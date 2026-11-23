import "server-only"
import { Schema, model, models, type InferSchemaType, type Model } from "mongoose"
import { INQUIRY_STATUSES, INQUIRY_TYPES } from "@/lib/schemas/common"

const inquirySchema = new Schema(
    {
        type: { type: String, enum: INQUIRY_TYPES, required: true },
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, lowercase: true, trim: true },
        phone: String,
        message: { type: String, required: true },
        product: { type: Schema.Types.ObjectId, ref: "Product" },
        serviceSlug: String,
        user: Schema.Types.ObjectId, // set when a logged-in customer sends it
        status: { type: String, enum: INQUIRY_STATUSES, default: "new" },
        assignedTo: Schema.Types.ObjectId, // staff member handling it
        notes: {
            type: [
                {
                    _id: false,
                    by: { type: Schema.Types.ObjectId, required: true },
                    text: { type: String, required: true },
                    at: { type: Date, default: Date.now },
                },
            ],
            default: [],
        },
    },
    { timestamps: true },
)

inquirySchema.index({ status: 1, createdAt: -1 })

export type InquiryDoc = InferSchemaType<typeof inquirySchema>
type InquiryModel = Model<InquiryDoc>

export const Inquiry: InquiryModel = (models.Inquiry as InquiryModel) ?? model<InquiryDoc>("Inquiry", inquirySchema)
