// Shapes and labels for the "My account" pages. Built from the DB documents
// on the server, and safe to pass to client components.

import type { ORDER_STATUSES, PAYMENT_METHODS, PAYMENT_STATUSES, SRI_LANKA_DISTRICTS } from "@/lib/schemas/common"

export type OrderStatus = (typeof ORDER_STATUSES)[number]
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number]
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]
export type District = (typeof SRI_LANKA_DISTRICTS)[number]

export type AccountUser = {
    id: string
    name: string
    email: string
    phone?: string
}

export type AddressFields = {
    fullName: string
    phone: string
    line1: string
    line2?: string
    city: string
    district: District
    postalCode?: string
}

export type SavedAddress = AddressFields & { id: string; isDefault: boolean }

export type OrderItem = {
    sku: string
    productSlug: string
    name: string
    variantLabel: string
    image: string
    unitPrice: number // cents
    quantity: number
    lineTotal: number // cents
}

export type Order = {
    orderNumber: string
    createdAt: string // ISO date
    status: OrderStatus
    paymentStatus: PaymentStatus
    paymentMethod: PaymentMethod
    items: OrderItem[]
    subtotal: number
    deliveryFee: number
    discount: number
    total: number
    shippingAddress: AddressFields
    statusHistory: { status: OrderStatus; at: string; note?: string }[]
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
    pending: "Pending",
    confirmed: "Confirmed",
    processing: "Packing",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
}

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
    cod: "Cash on delivery",
    payhere: "Card (PayHere)",
    bank_transfer: "Bank transfer",
}

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
    unpaid: "Not paid yet",
    pending: "Payment pending",
    paid: "Paid",
    failed: "Payment failed",
    refunded: "Refunded",
}

// Orders still on their way
export const isActiveOrder = (status: OrderStatus) => status !== "delivered" && status !== "cancelled"

// Customers can only cancel before we start packing
export const canCancelOrder = (status: OrderStatus) => status === "pending"

export const itemCount = (order: Pick<Order, "items">) => order.items.reduce((total, item) => total + item.quantity, 0)

// Fixed locale and time zone so the server and browser print the same date
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Colombo" })
const dateTimeFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Colombo" })

export const formatDate = (iso: string) => dateFormat.format(new Date(iso))
export const formatDateTime = (iso: string) => dateTimeFormat.format(new Date(iso))

export const formatAddressLines = (a: AddressFields) =>
    [a.line1, a.line2, a.city, [a.district, a.postalCode].filter(Boolean).join(" ")].filter(Boolean) as string[]
