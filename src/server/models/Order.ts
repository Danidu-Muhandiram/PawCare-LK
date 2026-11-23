import "server-only"
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose"
import { ORDER_STATUSES, PAYMENT_METHODS, PAYMENT_STATUSES } from "@/lib/schemas/common"
import { addressFields } from "./Address"
import { wholeNumber } from "./shared"

const money = { type: Number, required: true, min: 0, validate: wholeNumber } // cents

// A copy of the product as it was when the order was placed.
// Later price or name changes on the product never change old orders.
const orderItemSchema = new Schema(
    {
        product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        sku: { type: String, required: true },
        name: { type: String, required: true },
        variantLabel: { type: String, required: true },
        image: String,
        unitPrice: money,
        quantity: { type: Number, required: true, min: 1, validate: wholeNumber },
        lineTotal: money,
    },
    { _id: false },
)

const orderSchema = new Schema(
    {
        orderNumber: { type: String, required: true, unique: true }, // e.g. PC-10042
        user: { type: Schema.Types.ObjectId, required: true },
        customer: {
            name: { type: String, required: true },
            email: { type: String, required: true },
            phone: String,
        },
        items: {
            type: [orderItemSchema],
            validate: { validator: (v: unknown[]) => v.length > 0, message: "An order needs at least one item" },
        },
        subtotal: money,
        deliveryFee: { ...money, default: 0 },
        discount: { ...money, default: 0 },
        total: money,
        currency: { type: String, default: "LKR" },
        // Copied, not referenced, so editing a saved address doesn't change past orders
        shippingAddress: { type: new Schema(addressFields, { _id: false }), required: true },
        status: { type: String, enum: ORDER_STATUSES, default: "pending" },
        paymentStatus: { type: String, enum: PAYMENT_STATUSES, default: "unpaid" },
        paymentMethod: { type: String, enum: PAYMENT_METHODS, required: true },
        statusHistory: {
            type: [
                {
                    _id: false,
                    status: { type: String, enum: ORDER_STATUSES, required: true },
                    at: { type: Date, default: Date.now },
                    by: Schema.Types.ObjectId,
                    note: String,
                },
            ],
            default: [],
        },
        customerNote: String,
    },
    { timestamps: true },
)

orderSchema.index({ user: 1, createdAt: -1 }) // "My orders"
orderSchema.index({ status: 1, createdAt: -1 }) // admin order list

export type OrderDoc = InferSchemaType<typeof orderSchema>
type OrderModel = Model<OrderDoc>

export const Order: OrderModel = (models.Order as OrderModel) ?? model<OrderDoc>("Order", orderSchema)
