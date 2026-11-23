import "server-only"
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose"
import { INVENTORY_REASONS } from "@/lib/schemas/common"
import { wholeNumber } from "./shared"

// One row per stock change. Rows are only ever added, never edited,
// so this works as an audit trail. Write it through src/server/services/inventory.ts.
const inventoryHistorySchema = new Schema(
    {
        product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        sku: { type: String, required: true },
        change: { type: Number, required: true, validate: wholeNumber }, // +5 restock, -2 sale
        stockAfter: { type: Number, required: true, min: 0, validate: wholeNumber },
        reason: { type: String, enum: INVENTORY_REASONS, required: true },
        order: { type: Schema.Types.ObjectId, ref: "Order" },
        actor: Schema.Types.ObjectId, // user who made the change (staff, or the customer for a sale)
        note: String,
    },
    { timestamps: { createdAt: true, updatedAt: false } },
)

inventoryHistorySchema.index({ product: 1, createdAt: -1 })
inventoryHistorySchema.index({ sku: 1, createdAt: -1 })

export type InventoryHistoryDoc = InferSchemaType<typeof inventoryHistorySchema>
type InventoryHistoryModel = Model<InventoryHistoryDoc>

export const InventoryHistory: InventoryHistoryModel =
    (models.InventoryHistory as InventoryHistoryModel) ??
    model<InventoryHistoryDoc>("InventoryHistory", inventoryHistorySchema)
