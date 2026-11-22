import "server-only"
import mongoose from "mongoose"
import { env } from "@/server/env"

// Keep one connection across hot reloads and serverless calls,
// otherwise every request opens a new one.
type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null }

const globalForMongoose = globalThis as typeof globalThis & { mongoose?: Cache }
const cache: Cache = globalForMongoose.mongoose ?? { conn: null, promise: null }
globalForMongoose.mongoose = cache

export async function connectDB() {
    if (cache.conn) return cache.conn

    if (!cache.promise) {
        cache.promise = mongoose.connect(env.MONGODB_URI, {
            bufferCommands: false,
            // Fail after 5s instead of the default 30s when Atlas can't be reached
            serverSelectionTimeoutMS: 5000,
        })
    }

    try {
        cache.conn = await cache.promise
    } catch (err) {
        cache.promise = null
        throw err
    }

    return cache.conn
}
