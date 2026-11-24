import "server-only"
import type { AccountUser, Order, SavedAddress } from "@/lib/account"

// Sample data for building the account pages before auth and orders exist.
// Only used in development (see src/server/queries/account.ts). Delete this file once real data is connected.

const img = (path: string) => `https://res.cloudinary.com/dm-assets/image/upload/${path}`

export const MOCK_USER: AccountUser = {
    id: "mock-user-1",
    name: "Nimal Perera",
    email: "nimal@example.com",
    phone: "0771234567",
}

const HOME = {
    fullName: "Nimal Perera",
    phone: "0771234567",
    line1: "24/3 Flower Road",
    line2: "Kollupitiya",
    city: "Colombo 03",
    district: "Colombo",
    postalCode: "00300",
} as const

export const MOCK_ADDRESSES: SavedAddress[] = [
    { id: "addr-1", isDefault: true, ...HOME },
    {
        id: "addr-2",
        isDefault: false,
        fullName: "Nimal Perera",
        phone: "0812234567",
        line1: "15 Peradeniya Road",
        city: "Kandy",
        district: "Kandy",
        postalCode: "20000",
    },
]

export const MOCK_ORDERS: Order[] = [
    {
        orderNumber: "PC-10042",
        createdAt: "2026-11-23T09:15:00+05:30",
        status: "pending",
        paymentStatus: "unpaid",
        paymentMethod: "cod",
        items: [
            { sku: "DRL-ADT-CHE-1200G", productSlug: "drools-chicken-egg-adult", name: "Drools Chicken & Egg Adult Dog Food", variantLabel: "1.2 kg", image: img("v1795289991/petcare.lk/products/drools-chicken-and-egg-adult-original.webp"), unitPrice: 245000, quantity: 2, lineTotal: 490000 },
            { sku: "WHI-JUN-OCF-1100G", productSlug: "whiskas-junior-ocean-fish", name: "Whiskas Junior Ocean Fish Dry Cat Food", variantLabel: "1.1 kg", image: img("v1795290048/petcare.lk/products/whiskas-junior-ocean-fish-original.webp"), unitPrice: 285000, quantity: 1, lineTotal: 285000 },
        ],
        subtotal: 775000,
        deliveryFee: 35000,
        discount: 0,
        total: 810000,
        shippingAddress: HOME,
        statusHistory: [{ status: "pending", at: "2026-11-23T09:15:00+05:30" }],
    },
    {
        orderNumber: "PC-10038",
        createdAt: "2026-11-18T14:40:00+05:30",
        status: "shipped",
        paymentStatus: "unpaid",
        paymentMethod: "cod",
        items: [
            { sku: "PED-ADT-CHV-10KG", productSlug: "pedigree-adult-chicken-vegetables", name: "Pedigree Adult Chicken & Vegetables Dog Food", variantLabel: "10 kg", image: img("v1795290046/petcare.lk/products/pedigree-adult-chicken-vegetables-original.webp"), unitPrice: 1450000, quantity: 1, lineTotal: 1450000 },
        ],
        subtotal: 1450000,
        deliveryFee: 0,
        discount: 0,
        total: 1450000,
        shippingAddress: HOME,
        statusHistory: [
            { status: "pending", at: "2026-11-18T14:40:00+05:30" },
            { status: "confirmed", at: "2026-11-18T16:05:00+05:30" },
            { status: "processing", at: "2026-11-19T10:30:00+05:30" },
            { status: "shipped", at: "2026-11-20T09:10:00+05:30", note: "On the way with our delivery partner." },
        ],
    },
    {
        orderNumber: "PC-10031",
        createdAt: "2026-11-05T11:20:00+05:30",
        status: "delivered",
        paymentStatus: "paid",
        paymentMethod: "cod",
        items: [
            { sku: "MEO-ADT-MCK-1200G", productSlug: "me-o-mackerel-adult", name: "Me-O Mackerel Adult Cat Food", variantLabel: "1.2 kg", image: img("v1795290045/petcare.lk/products/me-o-mackerel-adult-original.webp"), unitPrice: 210000, quantity: 2, lineTotal: 420000 },
            { sku: "TET-MIN-TRP-100ML", productSlug: "tetramin-tropical-flakes", name: "TetraMin Tropical Flakes Fish Food", variantLabel: "100 ml (20 g)", image: img("v1795290047/petcare.lk/products/tetramin-tropical-flakes-original.jpg"), unitPrice: 180000, quantity: 1, lineTotal: 180000 },
        ],
        subtotal: 600000,
        deliveryFee: 35000,
        discount: 0,
        total: 635000,
        shippingAddress: MOCK_ADDRESSES[1],
        statusHistory: [
            { status: "pending", at: "2026-11-05T11:20:00+05:30" },
            { status: "confirmed", at: "2026-11-05T12:00:00+05:30" },
            { status: "processing", at: "2026-11-06T09:45:00+05:30" },
            { status: "shipped", at: "2026-11-06T15:30:00+05:30" },
            { status: "delivered", at: "2026-11-08T11:05:00+05:30", note: "Paid in cash on delivery." },
        ],
    },
    {
        orderNumber: "PC-10024",
        createdAt: "2026-10-28T19:02:00+05:30",
        status: "cancelled",
        paymentStatus: "unpaid",
        paymentMethod: "cod",
        items: [
            { sku: "VIT-MNU-BUD-650G", productSlug: "vitakraft-menu-budgerigar", name: "Vitakraft Menu Budgerigar Food", variantLabel: "650 g", image: img("v1795290048/petcare.lk/products/vitakraft-menu-bird-food-original.webp"), unitPrice: 240000, quantity: 1, lineTotal: 240000 },
        ],
        subtotal: 240000,
        deliveryFee: 35000,
        discount: 0,
        total: 275000,
        shippingAddress: HOME,
        statusHistory: [
            { status: "pending", at: "2026-10-28T19:02:00+05:30" },
            { status: "cancelled", at: "2026-10-28T19:30:00+05:30", note: "Cancelled by you." },
        ],
    },
]
