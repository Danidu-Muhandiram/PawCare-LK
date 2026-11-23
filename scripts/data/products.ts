// Development sample data. Run "npm run seed" after editing to push changes to MongoDB.
// Prices are in cents (LKR): 285000 = Rs 2,850. Prices, extra pack sizes and stock are demo values.

import type { PetType } from "../../src/lib/products"

export type SeedCategory = { name: string; slug: string; description?: string; sortOrder: number }

export type SeedProduct = {
    name: string
    slug: string
    brand: string
    category: string // category slug
    petTypes: PetType[]
    description: string
    images: { url: string; alt?: string }[]
    variants: { sku: string; label: string; price: number; salePrice?: number; stock: number }[]
}

export const SEED_CATEGORIES: SeedCategory[] = [
    { name: "Food", slug: "food", description: "Everyday dry and wet food.", sortOrder: 1 },
    { name: "Treats", slug: "treats", description: "Snacks and rewards.", sortOrder: 2 },
    { name: "Accessories", slug: "accessories", description: "Bowls, toys, beds and more.", sortOrder: 3 },
    { name: "Health & Care", slug: "health-care", description: "Supplements, grooming and hygiene.", sortOrder: 4 },
]

const img = (path: string) => `https://res.cloudinary.com/dm-assets/image/upload/${path}`

export const SEED_PRODUCTS: SeedProduct[] = [
    {
        name: "Whiskas Junior Ocean Fish Dry Cat Food",
        slug: "whiskas-junior-ocean-fish",
        brand: "Whiskas",
        category: "food",
        petTypes: ["cat"],
        description: "Ocean fish flavour dry cat food from the Whiskas Junior range. The pictured pack is labelled for mothers and kittens aged 2 to 12 months.",
        images: [{ url: img("v1795290048/petcare.lk/products/whiskas-junior-ocean-fish-original.webp") }],
        variants: [
            { sku: "WHI-JUN-OCF-450G", label: "450 g", price: 129000, stock: 30 },
            { sku: "WHI-JUN-OCF-1100G", label: "1.1 kg", price: 285000, stock: 24 },
        ],
    },
    {
        name: "Me-O Mackerel Adult Cat Food",
        slug: "me-o-mackerel-adult",
        brand: "Me-O",
        category: "food",
        petTypes: ["cat"],
        description: "Mackerel flavour dry cat food from the Me-O Adult range.",
        images: [{ url: img("v1795290045/petcare.lk/products/me-o-mackerel-adult-original.webp") }],
        variants: [
            { sku: "MEO-ADT-MCK-1200G", label: "1.2 kg", price: 210000, stock: 18 },
            { sku: "MEO-ADT-MCK-3KG", label: "3 kg", price: 480000, salePrice: 450000, stock: 6 },
        ],
    },
    {
        name: "Vitakraft Menu Budgerigar Food",
        slug: "vitakraft-menu-budgerigar",
        brand: "Vitakraft",
        category: "food",
        petTypes: ["bird"],
        description: "Vitakraft Menu bird food labelled for budgerigars, with herbs. The pictured pack contains 650 g.",
        images: [{ url: img("v1795290048/petcare.lk/products/vitakraft-menu-bird-food-original.webp") }],
        variants: [{ sku: "VIT-MNU-BUD-650G", label: "650 g", price: 240000, stock: 3 }],
    },
    {
        name: "Oxbow Essentials Adult Rabbit Food",
        slug: "oxbow-essentials-adult-rabbit",
        brand: "Oxbow",
        category: "food",
        petTypes: ["rabbit"],
        description: "Oxbow Essentials food labelled for adult rabbits. The pictured pack lists timothy hay as its first ingredient; the complete ingredient list is awaiting confirmation.",
        images: [{ url: img("v1795290046/petcare.lk/products/oxbow-essentials-adult-rabbit-original.webp") }],
        variants: [
            { sku: "OXB-ESS-RAB-5LB", label: "5 lb (2.25 kg)", price: 950000, stock: 5 },
            { sku: "OXB-ESS-RAB-10LB", label: "10 lb (4.5 kg)", price: 1750000, stock: 0 },
        ],
    },
    {
        name: "TetraMin Tropical Flakes Fish Food",
        slug: "tetramin-tropical-flakes",
        brand: "Tetra",
        category: "food",
        petTypes: ["fish"],
        description: "TetraMin Tropical Flakes fish food for tropical aquarium fish.",
        images: [{ url: img("v1795290047/petcare.lk/products/tetramin-tropical-flakes-original.jpg") }],
        variants: [
            { sku: "TET-MIN-TRP-100ML", label: "100 ml (20 g)", price: 180000, stock: 20 },
            { sku: "TET-MIN-TRP-250ML", label: "250 ml (52 g)", price: 340000, stock: 10 },
        ],
    },
    {
        name: "Drools Chicken & Egg Adult Dog Food",
        slug: "drools-chicken-egg-adult",
        brand: "Drools",
        category: "food",
        petTypes: ["dog"],
        description: "Chicken and egg dry dog food from the Drools Adult Nutrition range. The pictured pack contains 400 g.",
        images: [{ url: img("v1795289991/petcare.lk/products/drools-chicken-and-egg-adult-original.webp") }],
        variants: [
            { sku: "DRL-ADT-CHE-400G", label: "400 g", price: 89000, stock: 40 },
            { sku: "DRL-ADT-CHE-1200G", label: "1.2 kg", price: 245000, stock: 15 },
        ],
    },
    {
        name: "Pedigree Adult Chicken & Vegetables Dog Food",
        slug: "pedigree-adult-chicken-vegetables",
        brand: "Pedigree",
        category: "food",
        petTypes: ["dog"],
        description: "Chicken and vegetables dog food from the Pedigree Adult range. The pictured pack contains 10 kg.",
        images: [{ url: img("v1795290046/petcare.lk/products/pedigree-adult-chicken-vegetables-original.webp") }],
        variants: [
            { sku: "PED-ADT-CHV-3KG", label: "3 kg", price: 450000, stock: 10 },
            { sku: "PED-ADT-CHV-10KG", label: "10 kg", price: 1450000, stock: 4 },
        ],
    },
]
