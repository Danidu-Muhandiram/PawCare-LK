import Image from "next/image"
import type { ReactNode } from "react"
import { HeartHandshake, PackageCheck, Truck } from "lucide-react"

const PERKS = [
    { icon: Truck, text: "Track your orders from checkout to your door" },
    { icon: PackageCheck, text: "Save addresses for faster checkout" },
    { icon: HeartHandshake, text: "Friendly help from our care team" },
]

export type AuthImage = { src: string; width: number; height: number }

// Orange page with a form card. The orange top keeps the white header readable.
// The section fills the screen and centers its content, so short forms like login fit without scrolling.
export function AuthShell({ title, subtitle, children, footer, image }: { title: string; subtitle: string; children: ReactNode; footer?: ReactNode; image?: AuthImage }) {
    return (
        <section
            aria-labelledby="auth-title"
            className="relative isolate flex min-h-svh flex-1 items-center overflow-hidden bg-primary pb-10 pt-24 lg:pb-12 lg:pt-28"
            style={{ backgroundImage: "radial-gradient(ellipse at 75% 30%, #ff762a 0%, #ff5710 42%, #ff4d00 78%)" }}
        >
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[32px] border-white/[0.04]" />
            <div className="container relative mx-auto px-4 md:px-8">
                <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_440px] lg:gap-14">
                    <div className="hidden text-white lg:block">
                        <p className="text-sm font-bold uppercase tracking-[0.14em] text-white/85">Pet Shop account</p>
                        <p className="mt-3 text-[clamp(2.5rem,3.9vw,3.5rem)] font-black leading-[1.06] tracking-[-0.03em]">
                            Everything for your <span className="text-secondary">best friend,</span> in one place.
                        </p>
                        <ul className="mt-7 space-y-3.5">
                            {PERKS.map(({ icon: Icon, text }) => (
                                <li key={text} className="flex items-center gap-3 text-base font-semibold text-white/95 xl:text-lg">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15"><Icon aria-hidden="true" className="h-[18px] w-[18px]" /></span>
                                    {text}
                                </li>
                            ))}
                        </ul>
                        {image && (
                            <Image
                                src={image.src}
                                alt=""
                                width={image.width}
                                height={image.height}
                                sizes="280px"
                                className="mt-8 h-[340px] w-auto object-contain object-left-bottom drop-shadow-[0_24px_32px_rgba(92,34,10,0.35)] xl:h-[380px]"
                            />
                        )}
                    </div>

                    <div className="w-full rounded-3xl border border-white/60 bg-white p-5 shadow-[0_24px_64px_-24px_rgba(92,34,10,0.35)] sm:p-7">
                        <h1 id="auth-title" className="text-2xl font-black tracking-tight text-secondary md:text-[28px]">{title}</h1>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{subtitle}</p>
                        <div className="mt-6">{children}</div>
                        {footer && <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">{footer}</div>}
                    </div>
                </div>
            </div>
        </section>
    )
}
