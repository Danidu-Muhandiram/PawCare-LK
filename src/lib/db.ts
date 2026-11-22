import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is missing. Add it to .env.local")
}

// Keep one connection across hot reloads and serverless calls,
// otherwise every request opens a new one.
type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null }

const globalForMongoose = globalThis as typeof globalThis & { mongoose?: Cache }
const cache: Cache = globalForMongoose.mongoose ?? { conn: null, promise: null }
globalForMongoose.mongoose = cache

export async function connectDB() {
    if (cache.conn) return cache.conn

    if (!cache.promise) {
        cache.promise = mongoose.connect(MONGODB_URI!, { bufferCommands: false })
    }

    try {
        cache.conn = await cache.promise
    } catch (err) {
        cache.promise = null
        throw err
    }

    return cache.conn
}
