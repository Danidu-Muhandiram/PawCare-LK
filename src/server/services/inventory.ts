import "server-only"
import mongoose, { type ClientSession, type Types } from "mongoose"
import { ApiError, badRequest, notFound } from "@/server/api"
import { connectDB } from "@/server/db"
import { InventoryHistory, Product } from "@/server/models"
import type { INVENTORY_REASONS } from "@/lib/schemas/common"

// All stock changes go through this file so every change is logged
// and stock can never go below zero.

type Id = string | Types.ObjectId

export type StockChange = {
    sku: string
    change: number // +5 adds stock, -2 removes it
    reason: (typeof INVENTORY_REASONS)[number]
    actor?: Id // who made the change
    order?: Id
    note?: string
}

export const outOfStock = (sku: string) =>
    new ApiError(409, "OUT_OF_STOCK", "Sorry, there isn't enough stock for this item", { sku })

// Changes stock for one SKU and writes a history row.
// For removals the stock check and the update happen in one atomic query,
// so two people can't both buy the last pack.
export async function applyStockChange(input: StockChange, session?: ClientSession) {
    const sku = input.sku.trim().toUpperCase()
    if (!Number.isInteger(input.change) || input.change === 0) {
        throw badRequest("Stock change must be a whole number other than 0")
    }

    const match = input.change < 0 ? { sku, stock: { $gte: -input.change } } : { sku }
    const updated = await Product.findOneAndUpdate(
        { variants: { $elemMatch: match } },
        { $inc: { "variants.$[v].stock": input.change } },
        { arrayFilters: [{ "v.sku": sku }], returnDocument: "after", projection: { variants: 1 }, session },
    ).lean()

    if (!updated) {
        const exists = await Product.exists({ "variants.sku": sku }).session(session ?? null)
        throw exists ? outOfStock(sku) : notFound(`No product with SKU ${sku}`)
    }

    const stockAfter = updated.variants.find(v => v.sku === sku)!.stock

    await InventoryHistory.create(
        [{ product: updated._id, sku, change: input.change, stockAfter, reason: input.reason, actor: input.actor, order: input.order, note: input.note }],
        { session },
    )

    return { productId: updated._id, sku, stockAfter }
}

type OrderLine = { sku: string; quantity: number }

// Adds up lines with the same SKU so each one is checked once
function mergeLines(lines: OrderLine[]) {
    const totals = new Map<string, number>()
    for (const line of lines) {
        const sku = line.sku.trim().toUpperCase()
        totals.set(sku, (totals.get(sku) ?? 0) + line.quantity)
    }
    return [...totals].map(([sku, quantity]) => ({ sku, quantity }))
}

// Takes stock for every line of an order inside one transaction.
// If any line is short, nothing is taken at all.
export async function reserveStock(lines: OrderLine[], ctx: { actor?: Id; order?: Id } = {}) {
    await connectDB()
    return mongoose.connection.transaction(async session => {
        const results = []
        for (const line of mergeLines(lines)) {
            results.push(await applyStockChange({ ...line, change: -line.quantity, reason: "sale", ...ctx }, session))
        }
        return results
    })
}

// Puts stock back when an order is cancelled
export async function releaseStock(lines: OrderLine[], ctx: { actor?: Id; order?: Id; note?: string } = {}) {
    await connectDB()
    return mongoose.connection.transaction(async session => {
        const results = []
        for (const line of mergeLines(lines)) {
            results.push(await applyStockChange({ ...line, change: line.quantity, reason: "cancel", ...ctx }, session))
        }
        return results
    })
}
