import "server-only"
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose"
import { wholeNumber } from "./shared"

// Saved cart for logged-in customers. Guests keep their cart in the browser
// and it gets merged into this one when they log in.
// No prices here on purpose: they are always looked up fresh from the product.
const cartSchema = new Schema(
    {
        user: { type: Schema.Types.ObjectId, required: true, unique: true },
        items: {
            type: [
                {
                    _id: false,
                    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
                    sku: { type: String, required: true, uppercase: true },
                    quantity: { type: Number, required: true, min: 1, max: 99, validate: wholeNumber },
                },
            ],
            default: [],
        },
    },
    { timestamps: true },
)

export type CartDoc = InferSchemaType<typeof cartSchema>
type CartModel = Model<CartDoc>

export const Cart: CartModel = (models.Cart as CartModel) ?? model<CartDoc>("Cart", cartSchema)
