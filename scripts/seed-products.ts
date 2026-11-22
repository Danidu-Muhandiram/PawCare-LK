// Loads the products from scripts/data/products.ts into MongoDB.
// Safe to run again: existing products are updated by slug, not duplicated.
// Run with: npm run seed

import mongoose from "mongoose"
import { connectDB } from "../src/server/db"
import { ProductModel } from "../src/server/models/Product"
import { SEED_PRODUCTS } from "./data/products"

async function seed() {
    await connectDB()
    await ProductModel.syncIndexes()

    const result = await ProductModel.bulkWrite(
        SEED_PRODUCTS.map(product => ({
            updateOne: {
                filter: { slug: product.slug },
                update: { $set: product },
                upsert: true,
            },
        })),
    )

    console.log(`Added ${result.upsertedCount}, updated ${result.modifiedCount}, total in DB: ${await ProductModel.countDocuments()}`)
}

seed()
    .catch(err => {
        console.error("Seed failed:", err.message)
        process.exitCode = 1
    })
    .finally(() => mongoose.disconnect())
