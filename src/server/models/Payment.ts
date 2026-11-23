import "server-only"
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose"
import { PAYMENT_METHODS, PAYMENT_RECORD_STATUSES } from "@/lib/schemas/common"
import { wholeNumber } from "./shared"

// One payment attempt for an order. Never store card numbers or CVV here,
// only the reference id the payment gateway gives back.
const paymentSchema = new Schema(
    {
        order: { type: Schema.Types.ObjectId, ref: "Order", required: true, index: true },
        provider: { type: String, enum: PAYMENT_METHODS, required: true },
        providerRef: String, // gateway's payment id
        amount: { type: Number, required: true, min: 0, validate: wholeNumber }, // cents
        currency: { type: String, default: "LKR" },
        status: { type: String, enum: PAYMENT_RECORD_STATUSES, default: "pending" },
        rawStatus: String, // status text exactly as the gateway sent it, for debugging
    },
    { timestamps: true },
)

// Stops the same gateway callback from being recorded twice
paymentSchema.index(
    { provider: 1, providerRef: 1 },
    { unique: true, partialFilterExpression: { providerRef: { $type: "string" } } },
)

export type PaymentDoc = InferSchemaType<typeof paymentSchema>
type PaymentModel = Model<PaymentDoc>

export const Payment: PaymentModel = (models.Payment as PaymentModel) ?? model<PaymentDoc>("Payment", paymentSchema)
