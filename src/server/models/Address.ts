import "server-only"
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose"
import { SRI_LANKA_DISTRICTS } from "@/lib/schemas/common"

// Fields shared by saved addresses and the copy stored on each order
export const addressFields = {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    line1: { type: String, required: true, trim: true },
    line2: { type: String, trim: true },
    city: { type: String, required: true, trim: true },
    district: { type: String, required: true, enum: SRI_LANKA_DISTRICTS },
    postalCode: { type: String, trim: true },
} as const

const addressSchema = new Schema(
    {
        // Always query with the logged-in user's id so people only see their own addresses
        user: { type: Schema.Types.ObjectId, required: true, index: true },
        ...addressFields,
        isDefault: { type: Boolean, default: false },
    },
    { timestamps: true },
)

export type AddressDoc = InferSchemaType<typeof addressSchema>
type AddressModel = Model<AddressDoc>

export const Address: AddressModel = (models.Address as AddressModel) ?? model<AddressDoc>("Address", addressSchema)
