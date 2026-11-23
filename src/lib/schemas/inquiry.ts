import { z } from "zod"
import { INQUIRY_TYPES, objectId, phone } from "./common"

export const inquiryInput = z
    .object({
        type: z.enum(INQUIRY_TYPES),
        name: z.string().trim().min(2).max(80),
        email: z.email("Enter a valid email"),
        phone: phone.optional(),
        message: z.string().trim().min(10, "Please write a little more").max(2000),
        product: objectId.optional(),
        serviceSlug: z.string().trim().max(60).optional(),
    })
    .refine(i => i.type !== "product" || i.product, { message: "Product is required", path: ["product"] })
    .refine(i => i.type !== "service" || i.serviceSlug, { message: "Service is required", path: ["serviceSlug"] })

export type InquiryInput = z.infer<typeof inquiryInput>
