import "server-only"
import { Schema, model, models, type ClientSession, type Model } from "mongoose"

// Simple counters for readable numbers like order PC-10001, PC-10002...
const counterSchema = new Schema({
    _id: { type: String, required: true }, // counter name, e.g. "order"
    seq: { type: Number, default: 0 },
})

type CounterModel = Model<{ _id: string; seq: number }>

export const Counter: CounterModel = (models.Counter as CounterModel) ?? model("Counter", counterSchema)

// Atomic, so two orders placed at the same time never get the same number
export async function nextSequence(name: string, session?: ClientSession) {
    const counter = await Counter.findOneAndUpdate(
        { _id: name },
        { $inc: { seq: 1 } },
        { upsert: true, returnDocument: "after", session },
    )
    return counter.seq
}

export async function nextOrderNumber(session?: ClientSession) {
    return `PC-${10000 + (await nextSequence("order", session))}`
}
