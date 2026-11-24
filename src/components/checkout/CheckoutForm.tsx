"use client"

import { useState, useSyncExternalStore, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Banknote, CheckCircle2, CreditCard, Loader2, Lock, MapPinPlus, ShoppingBag } from "lucide-react"
import { AddressCard } from "@/components/account/AddressCard"
import { AddressForm } from "@/components/account/AddressForm"
import { FormAlert, demoSubmit } from "@/components/forms/fields"
import { focusRing } from "@/components/forms/styles"
import { Dialog } from "@/components/ui/dialog"
import type { SavedAddress } from "@/lib/account"
import { useCart } from "@/lib/cart"
import { deliveryEstimate, deliveryFee, FREE_DELIVERY_FROM } from "@/lib/delivery"
import { formatLKR } from "@/lib/money"
import type { AddressInput } from "@/lib/schemas/account"

// Cart lives in the browser, so wait until we're on the client before showing it
const subscribe = () => () => {}
const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false)

function Step({ number, title, children, aside }: { number: number; title: string; children: ReactNode; aside?: ReactNode }) {
    return (
        <section aria-labelledby={`step-${number}`} className="rounded-3xl border border-stone-200 bg-white p-5 md:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 id={`step-${number}`} className="flex items-center gap-3 text-lg font-bold tracking-tight text-secondary md:text-xl">
                    <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-black text-white">{number}</span>
                    {title}
                </h2>
                {aside}
            </div>
            {children}
        </section>
    )
}

export function CheckoutForm({ user, initialAddresses }: { user: { name: string; email: string }; initialAddresses: SavedAddress[] }) {
    const router = useRouter()
    const hydrated = useHydrated()
    const { items } = useCart()
    const [addresses, setAddresses] = useState(initialAddresses)
    const [addressId, setAddressId] = useState(() => (initialAddresses.find(a => a.isDefault) ?? initialAddresses[0])?.id ?? "")
    const [adding, setAdding] = useState(false)
    const [note, setNote] = useState("")
    const [placing, setPlacing] = useState(false)
    const [error, setError] = useState("")

    const address = addresses.find(a => a.id === addressId)
    const itemCount = items.reduce((total, item) => total + item.quantity, 0)
    // Shown for reference only. The server works out the real prices and fee when the order is placed.
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)
    const fee = deliveryFee(address?.district, subtotal)
    const total = subtotal + (fee ?? 0)

    const addAddress = (data: AddressInput) => {
        const added: SavedAddress = { ...data, id: `addr-${Date.now()}` }
        setAddresses(list => [...(data.isDefault ? list.map(a => ({ ...a, isDefault: false })) : list), added])
        setAddressId(added.id)
        setAdding(false)
        setError("")
    }

    const placeOrder = async () => {
        if (!address) {
            setError("Choose a delivery address first.")
            document.getElementById("step-1")?.scrollIntoView({ behavior: "smooth", block: "center" })
            return
        }
        setError("")
        setPlacing(true)
        // TODO: send { addressId, paymentMethod: "cod", note, items: [{ sku, quantity }] } to the orders API.
        // The server checks stock, works out prices and returns the new order number.
        await demoSubmit()
        router.push("/checkout/success?order=PC-10042")
    }

    if (!hydrated) {
        return <div role="status" className="container mx-auto px-4 text-sm text-slate-600 md:px-8">Loading checkout...</div>
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 md:px-8">
                <div className="mx-auto max-w-lg rounded-3xl border border-stone-200 bg-white p-8 text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#B93800]"><ShoppingBag aria-hidden="true" className="h-6 w-6" /></span>
                    <h1 className="mt-4 text-2xl font-black tracking-tight text-secondary">Your cart is empty</h1>
                    <p className="mt-2 text-sm text-slate-600">Add a few things to your cart, then come back to check out.</p>
                    <Link href="/shop" className={`mt-5 inline-flex min-h-12 items-center rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-secondary ${focusRing}`}>Go to the shop</Link>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 md:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-secondary md:text-4xl">Checkout</h1>
                    <p className="mt-1 text-sm text-slate-600">Ordering as {user.name} ({user.email})</p>
                </div>
                <Link href="/cart" className={`inline-flex min-h-11 items-center rounded-lg text-sm font-semibold text-[#B93800] hover:underline ${focusRing}`}>Back to cart</Link>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
                <div className="space-y-6">
                    <Step number={1} title="Delivery address" aside={addresses.length > 0 && (
                        <button type="button" onClick={() => setAdding(true)} className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-[#B93800] hover:bg-orange-50 ${focusRing}`}><MapPinPlus aria-hidden="true" className="h-4 w-4" />Add new</button>
                    )}>
                        {addresses.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center">
                                <p className="font-semibold text-secondary">Where should we deliver?</p>
                                <p className="mt-1 text-sm text-slate-600">Add your address to continue. We&apos;ll save it for next time.</p>
                                <button type="button" onClick={() => setAdding(true)} className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-white hover:bg-secondary ${focusRing}`}><MapPinPlus aria-hidden="true" className="h-4 w-4" />Add address</button>
                            </div>
                        ) : (
                            <fieldset>
                                <legend className="sr-only">Choose a delivery address</legend>
                                <div className="grid gap-3 md:grid-cols-2">
                                    {addresses.map(a => {
                                        const selected = a.id === addressId
                                        return (
                                            <label key={a.id} className={`relative block cursor-pointer rounded-2xl ring-2 transition-shadow has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${selected ? "ring-primary" : "ring-transparent hover:ring-primary/30"}`}>
                                                <input type="radio" name="address" value={a.id} checked={selected} onChange={() => { setAddressId(a.id); setError("") }} className="sr-only" />
                                                <AddressCard
                                                    address={a}
                                                    badge={selected
                                                        ? <CheckCircle2 aria-label="Selected" className="h-5 w-5 shrink-0 text-primary" />
                                                        : a.isDefault && <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">Default</span>}
                                                />
                                            </label>
                                        )
                                    })}
                                </div>
                            </fieldset>
                        )}
                        {address && <p className="mt-3 text-sm text-slate-600">Usually arrives in <strong className="text-secondary">{deliveryEstimate(address.district)}</strong>.</p>}
                    </Step>

                    <Step number={2} title="Payment">
                        <fieldset className="space-y-3">
                            <legend className="sr-only">Choose how to pay</legend>
                            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-primary bg-orange-50/40 p-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary">
                                <input type="radio" name="payment" value="cod" defaultChecked className="mt-1 h-4 w-4 accent-primary" />
                                <Banknote aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#B93800]" />
                                <span><span className="block font-bold text-secondary">Cash on delivery</span><span className="text-sm text-slate-600">Pay in cash when your order arrives.</span></span>
                            </label>
                            <label className="flex cursor-not-allowed items-start gap-3 rounded-2xl border border-slate-200 p-4 opacity-70">
                                <input type="radio" name="payment" value="payhere" disabled className="mt-1 h-4 w-4" />
                                <CreditCard aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                                <span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-2 font-bold text-secondary">Card payment <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">Coming soon</span></span><span className="text-sm text-slate-600">Visa, Mastercard and more through PayHere.</span></span>
                            </label>
                        </fieldset>
                    </Step>

                    <Step number={3} title="Review your items" aside={<Link href="/cart" className={`inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-[#B93800] hover:bg-orange-50 ${focusRing}`}>Edit cart</Link>}>
                        <ul className="divide-y divide-slate-100">
                            {items.map(item => (
                                <li key={item.sku} className="flex items-center gap-3 py-3 first:pt-0">
                                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#F8F7F4]"><Image src={item.image} alt="" fill sizes="56px" className="object-contain p-1" /></div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-bold text-secondary">{item.name}</p>
                                        <p className="text-sm text-slate-500">{item.variantLabel} · {formatLKR(item.price)} × {item.quantity}</p>
                                    </div>
                                    <p className="shrink-0 text-sm font-bold tabular-nums text-secondary">{formatLKR(item.price * item.quantity)}</p>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-4 border-t border-slate-100 pt-4">
                            <label htmlFor="order-note" className="block text-sm font-semibold text-secondary">Note for delivery <span className="text-xs font-normal text-slate-500">(optional)</span></label>
                            <textarea id="order-note" rows={2} maxLength={500} value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. Call before you come, gate code, best time to deliver" className={`mt-1.5 block w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-3 text-base text-secondary placeholder:text-slate-400 md:text-sm ${focusRing}`} />
                        </div>
                    </Step>
                </div>

                <aside aria-labelledby="summary-title" className="rounded-3xl border border-orange-100 bg-[#fffaf3] p-5 lg:sticky lg:top-6">
                    <h2 id="summary-title" className="text-xl font-bold tracking-tight text-secondary">Order summary</h2>
                    <dl className="mt-4 space-y-3 text-sm text-slate-600">
                        <div className="flex justify-between gap-3"><dt>Items ({itemCount})</dt><dd className="tabular-nums text-secondary">{formatLKR(subtotal)}</dd></div>
                        <div className="flex justify-between gap-3"><dt>Delivery</dt><dd className="tabular-nums text-secondary">{fee === null ? "Choose an address" : fee === 0 ? "Free" : formatLKR(fee)}</dd></div>
                        <div className="flex items-baseline justify-between gap-3 border-t border-orange-100 pt-3 text-secondary"><dt className="font-bold">Total</dt><dd className="text-2xl font-black tabular-nums">{formatLKR(total)}</dd></div>
                    </dl>
                    {subtotal < FREE_DELIVERY_FROM && <p className="mt-3 rounded-xl bg-white p-3 text-xs text-slate-600">Add {formatLKR(FREE_DELIVERY_FROM - subtotal)} more for free delivery.</p>}

                    {error && <div className="mt-4"><FormAlert tone="error">{error}</FormAlert></div>}
                    <button type="button" onClick={placeOrder} disabled={placing} className={`mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-base font-bold text-white hover:bg-secondary disabled:cursor-wait disabled:opacity-70 ${focusRing}`}>
                        {placing ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Lock aria-hidden="true" className="h-4 w-4" />}
                        {placing ? "Placing order..." : `Place order · ${formatLKR(total)}`}
                    </button>
                    <p className="mt-3 text-xs leading-relaxed text-slate-500">Prices and stock are checked again when you place your order. You&apos;ll pay {formatLKR(total)} in cash on delivery.</p>
                    <p className="mt-2 rounded-xl bg-orange-50 p-2.5 text-xs text-slate-600"><strong>Demo only:</strong> no real order is created yet.</p>
                </aside>
            </div>

            <Dialog open={adding} onClose={() => setAdding(false)} title="Add a delivery address" description="We deliver anywhere in Sri Lanka.">
                {adding && <AddressForm forceDefault={addresses.length === 0} onSave={addAddress} onCancel={() => setAdding(false)} />}
            </Dialog>
        </div>
    )
}
