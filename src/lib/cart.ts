"use client"

import { useMemo, useSyncExternalStore } from "react"

// One line in the browser cart = one pack size (SKU).
// price is only for showing totals; the server works out the real price at checkout.
export type CartProduct = {
    sku: string
    productId: string
    slug: string
    name: string
    variantLabel: string
    category: string // display label, e.g. "Cat Food"
    price: number // cents
    image: string
}

export type CartItem = CartProduct & { quantity: number }

// v2: items are keyed by SKU and prices are in cents (LKR). Old v1 carts are ignored.
const STORAGE_KEY = "pet-shop-cart-v2"
const CHANGE_EVENT = "pet-shop-cart-change"
let memorySnapshot = "[]"
let storageUnavailable = false

function getSnapshot() {
    if (storageUnavailable) return memorySnapshot
    try {
        memorySnapshot = window.localStorage.getItem(STORAGE_KEY) ?? "[]"
        return memorySnapshot
    } catch {
        return memorySnapshot
    }
}

function parseItems(snapshot: string): CartItem[] {
    try {
        const items: unknown = JSON.parse(snapshot)
        if (!Array.isArray(items)) return []
        return items.filter((item): item is CartItem =>
            item !== null && typeof item === "object" &&
            typeof item.sku === "string" && typeof item.productId === "string" &&
            typeof item.slug === "string" && typeof item.name === "string" &&
            typeof item.variantLabel === "string" && typeof item.category === "string" &&
            typeof item.image === "string" && Number.isSafeInteger(item.price) && item.price >= 0 &&
            Number.isInteger(item.quantity) && item.quantity > 0
        )
    } catch {
        return []
    }
}

function saveItems(items: CartItem[]) {
    memorySnapshot = JSON.stringify(items)
    try {
        window.localStorage.setItem(STORAGE_KEY, memorySnapshot)
    } catch {
        storageUnavailable = true
    }
    window.dispatchEvent(new Event(CHANGE_EVENT))
}

function subscribe(onChange: () => void) {
    const onStorage = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY || event.key === null) onChange()
    }
    window.addEventListener(CHANGE_EVENT, onChange)
    window.addEventListener("storage", onStorage)
    return () => {
        window.removeEventListener(CHANGE_EVENT, onChange)
        window.removeEventListener("storage", onStorage)
    }
}

function addItem(product: CartProduct, quantity = 1) {
    if (!Number.isSafeInteger(quantity) || quantity < 1) return
    const items = parseItems(getSnapshot())
    const existing = items.find(item => item.sku === product.sku)
    const { sku, productId, slug, name, variantLabel, category, price, image } = product
    saveItems(existing
        ? items.map(item => item.sku === sku ? { ...item, quantity: Math.min(99, item.quantity + quantity) } : item)
        : [...items, { sku, productId, slug, name, variantLabel, category, price, image, quantity: Math.min(99, quantity) }])
}

function changeQuantity(sku: string, delta: number) {
    saveItems(parseItems(getSnapshot()).map(item => item.sku === sku
        ? { ...item, quantity: Math.min(99, Math.max(1, item.quantity + delta)) }
        : item))
}

function removeItem(sku: string) {
    saveItems(parseItems(getSnapshot()).filter(item => item.sku !== sku))
}

function clearCart() {
    saveItems([])
}

const getServerSnapshot = () => "[]"

export function useCart() {
    const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
    const items = useMemo(() => parseItems(snapshot), [snapshot])
    return { items, addItem, changeQuantity, removeItem, clearCart }
}
