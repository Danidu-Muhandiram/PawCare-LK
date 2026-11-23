// Loads sample categories and products from scripts/data/products.ts into MongoDB.
// For development only. Real catalog changes should go through the admin dashboard.
// Safe to run again: records are matched by slug and updated, not duplicated.
// Note: re-running resets stock for the seeded pack sizes.
// Run with: npm run seed

import mongoose from "mongoose"
import { connectDB } from "../src/server/db"
import * as models from "../src/server/models"
import { SEED_CATEGORIES, SEED_PRODUCTS } from "./data/products"

const { Category, Product } = models

// Fields from the old product shape that should be removed if they're still there
const LEGACY_FIELDS = { id: "", price: "", rating: "", image: "", packSize: "", availability: "", originalPrice: "", badge: "", badgeColor: "" }

async function seed() {
    if (process.env.NODE_ENV === "production") {
        throw new Error("Refusing to seed: NODE_ENV is production")
    }

    await connectDB()

    // The old numeric "id" unique index blocks the new shape, so remove it first
    await Product.collection.dropIndex("id_1").catch(() => {})

    const categoryIds = new Map<string, mongoose.Types.ObjectId>()
    for (const category of SEED_CATEGORIES) {
        const doc = await Category.findOneAndUpdate(
            { slug: category.slug },
            { $set: { ...category, isActive: true } },
            { upsert: true, returnDocument: "after", runValidators: true },
        )
        categoryIds.set(category.slug, doc._id)
    }

    for (const { category, ...product } of SEED_PRODUCTS) {
        const categoryId = categoryIds.get(category)
        if (!categoryId) throw new Error(`Unknown category "${category}" on ${product.slug}`)

        await Product.findOneAndUpdate(
            { slug: product.slug },
            { $set: { ...product, category: categoryId, status: "active" } },
            { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
        )
    }

    // Mongoose ignores $unset for fields that aren't in the schema, so clear old fields directly
    await Product.collection.updateMany({}, { $unset: LEGACY_FIELDS })

    // Create the indexes defined in every model (and drop old ones)
    for (const model of Object.values(models)) {
        if (typeof model === "function" && "syncIndexes" in model) await model.syncIndexes()
    }

    console.log(
        `Seeded ${SEED_CATEGORIES.length} categories and ${SEED_PRODUCTS.length} products. ` +
            `In DB: ${await Category.countDocuments()} categories, ${await Product.countDocuments()} products.`,
    )
}

seed()
    .catch(err => {
        console.error("Seed failed:", err.message)
        process.exitCode = 1
    })
    .finally(() => mongoose.disconnect())
