"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, Minus, Package, Plus, ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/cart"
import { formatLKR } from "@/lib/money"
import { CATALOG_DEMO_NOTE, defaultVariant, toCartProduct, variantPrice, type Product } from "@/lib/products"

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"

export function ProductPurchase({ product }: { product: Product }) {
    const { addItem, items } = useCart()
    const [sku, setSku] = useState(() => defaultVariant(product).sku)
    const [quantity, setQuantity] = useState(1)
    const [message, setMessage] = useState("")
    const variant = product.variants.find(v => v.sku === sku) ?? defaultVariant(product)
    const inCart = items.find(item => item.sku === variant.sku)?.quantity ?? 0
    const unavailable = !variant.inStock

    const selectVariant = (nextSku: string) => {
        setSku(nextSku)
        setQuantity(1)
        setMessage("")
    }

    return (
        <div className="mt-6">
            <fieldset>
                <legend className="text-sm font-bold text-secondary">Pack size</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                    {product.variants.map(v => {
                        const selected = v.sku === variant.sku
                        return (
                            <label key={v.sku} className={`relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${selected ? "border-primary bg-orange-50 text-[#B93800]" : "border-slate-200 text-secondary hover:border-primary/40"} ${v.inStock ? "" : "opacity-60"}`}>
                                <input type="radio" name={`pack-${product.id}`} value={v.sku} checked={selected} onChange={() => selectVariant(v.sku)} className="sr-only" />
                                {v.label}
                                {!v.inStock && <span className="text-xs font-medium text-slate-500">(out of stock)</span>}
                            </label>
                        )
                    })}
                </div>
            </fieldset>

            <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-3xl font-black text-secondary">{formatLKR(variantPrice(variant))}</p>
                {variant.salePrice !== undefined && <p className="text-base text-slate-400 line-through"><span className="sr-only">Previously </span>{formatLKR(variant.price)}</p>}
                <span className="text-xs font-medium text-slate-500">Demo price</span>
            </div>
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-secondary"><Package aria-hidden="true" className="h-4 w-4 text-[#B93800]" />{variant.inStock ? "In stock" : "Out of stock"}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">{CATALOG_DEMO_NOTE}</p>

            <div className="mt-5 border-t border-orange-100 pt-5">
                <div className="flex flex-wrap items-center gap-3">
                    <div role="group" aria-label="Quantity to add" className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1">
                        <button type="button" onClick={() => setQuantity(value => Math.max(1, value - 1))} disabled={quantity === 1 || unavailable} aria-label="Decrease quantity" className={`flex h-11 w-11 items-center justify-center rounded-lg hover:bg-orange-50 disabled:opacity-30 ${focus}`}><Minus aria-hidden="true" className="h-4 w-4" /></button>
                        <span className="min-w-9 text-center font-bold tabular-nums"><span className="sr-only">Quantity: </span>{quantity}</span>
                        <button type="button" onClick={() => setQuantity(value => Math.min(99, value + 1))} disabled={quantity === 99 || unavailable} aria-label="Increase quantity" className={`flex h-11 w-11 items-center justify-center rounded-lg hover:bg-orange-50 disabled:opacity-30 ${focus}`}><Plus aria-hidden="true" className="h-4 w-4" /></button>
                    </div>
                    <button type="button" disabled={unavailable} onClick={() => {
                        addItem(toCartProduct(product, variant), quantity)
                        setMessage(`${quantity} × ${variant.label} added. ${inCart + quantity} of this size in your cart.`)
                    }} className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50 ${focus}`}><ShoppingBag aria-hidden="true" className="h-4 w-4" />{unavailable ? "Out of stock" : "Add to Cart"}</button>
                </div>
                <p role="status" aria-live="polite" aria-atomic="true" className="mt-3 min-h-6 text-sm text-slate-600">{message && <span className="inline-flex items-start gap-2"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B93800]" />{message}</span>}</p>
                {inCart > 0 && <Link href="/cart" className={`inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-[#B93800] hover:underline ${focus}`}>View cart ({inCart} of this size)</Link>}
            </div>
        </div>
    )
}
