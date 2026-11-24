"use client"

import { useId, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react"
import { AlertCircle, Check, CheckCircle2, ChevronDown, Eye, EyeOff, Info, Loader2 } from "lucide-react"
import { PASSWORD_RULES } from "@/lib/schemas/auth"

import { focusRing } from "./styles"
export { focusRing }

type SelectFieldProps = {
    label: string
    error?: string
    placeholder: string
    options: readonly string[]
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id">

export function SelectField({ label, error, placeholder, options, className, ...props }: SelectFieldProps) {
    const id = useId()
    const errorId = `${id}-error`
    return (
        <div className={className}>
            <label htmlFor={id} className="block text-sm font-semibold text-secondary">{label}</label>
            <div className="relative mt-1.5">
                <select
                    id={id}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                    className={`${inputBase} appearance-none pr-10 ${error ? "border-red-400 bg-red-50/40" : "border-slate-200"} ${props.value ? "" : "text-slate-400"}`}
                    {...props}
                >
                    <option value="" disabled>{placeholder}</option>
                    {options.map(option => <option key={option} value={option} className="text-secondary">{option}</option>)}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
            {error && <FieldError id={errorId}>{error}</FieldError>}
        </div>
    )
}

export function CheckboxField({ label, description, checked, onChange }: { label: string; description?: string; checked: boolean; onChange: (checked: boolean) => void }) {
    const id = useId()
    return (
        <div className="flex items-start gap-3">
            <input
                id={id}
                type="checkbox"
                checked={checked}
                onChange={event => onChange(event.target.checked)}
                aria-describedby={description ? `${id}-desc` : undefined}
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
            <div>
                <label htmlFor={id} className="cursor-pointer text-sm font-semibold text-secondary">{label}</label>
                {description && <p id={`${id}-desc`} className="text-xs text-slate-500">{description}</p>}
            </div>
        </div>
    )
}

const inputBase =
    "block min-h-12 w-full min-w-0 rounded-xl border bg-slate-50/50 px-3 py-3 text-base text-secondary placeholder:text-slate-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 md:text-sm"

type FieldProps = {
    label: string
    error?: string
    hint?: ReactNode
    optional?: boolean
    labelAction?: ReactNode // e.g. "Forgot password?" link next to the label
} & Omit<InputHTMLAttributes<HTMLInputElement>, "id">

export function TextField({ label, error, hint, optional, labelAction, className, ...props }: FieldProps) {
    const id = useId()
    const hintId = `${id}-hint`
    const errorId = `${id}-error`
    const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined

    return (
        <div className={className}>
            <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={id} className="block text-sm font-semibold text-secondary">
                    {label} {optional && <span className="text-xs font-normal text-slate-500">(optional)</span>}
                </label>
                {labelAction}
            </div>
            <input
                id={id}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy}
                className={`${inputBase} mt-1.5 ${error ? "border-red-400 bg-red-50/40" : "border-slate-200"}`}
                {...props}
            />
            {hint && !error && <p id={hintId} className="mt-1.5 text-xs leading-relaxed text-slate-500">{hint}</p>}
            {error && <FieldError id={errorId}>{error}</FieldError>}
        </div>
    )
}

export function PasswordField({ label, error, hint, labelAction, className, ...props }: Omit<FieldProps, "type" | "optional">) {
    const id = useId()
    const [visible, setVisible] = useState(false)
    const hintId = `${id}-hint`
    const errorId = `${id}-error`
    const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined

    return (
        <div className={className}>
            <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={id} className="block text-sm font-semibold text-secondary">{label}</label>
                {labelAction}
            </div>
            <div className="relative mt-1.5">
                <input
                    id={id}
                    type={visible ? "text" : "password"}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={describedBy}
                    className={`${inputBase} pr-12 ${error ? "border-red-400 bg-red-50/40" : "border-slate-200"}`}
                    {...props}
                />
                <button
                    type="button"
                    onClick={() => setVisible(v => !v)}
                    aria-label={visible ? "Hide password" : "Show password"}
                    aria-pressed={visible}
                    aria-controls={id}
                    className={`absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-secondary ${focusRing}`}
                >
                    {visible ? <EyeOff aria-hidden="true" className="h-4 w-4" /> : <Eye aria-hidden="true" className="h-4 w-4" />}
                </button>
            </div>
            {error && <FieldError id={errorId}>{error}</FieldError>}
            {/* Keep the strength checklist visible even when there's an error */}
            {hint && <div id={hintId} className="mt-1.5 text-xs leading-relaxed text-slate-500">{hint}</div>}
        </div>
    )
}

function FieldError({ id, children }: { id: string; children: ReactNode }) {
    return (
        <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            {children}
        </p>
    )
}

// Live checklist under a new-password field
export function PasswordStrength({ password, id }: { password: string; id?: string }) {
    const passed = PASSWORD_RULES.filter(rule => rule.test(password)).length
    const strong = passed === PASSWORD_RULES.length && password.length >= 12
    const level = password ? (strong ? 3 : passed === PASSWORD_RULES.length ? 2 : 1) : 0
    const levelText = ["", "Weak", "Good", "Strong"][level]
    const barColor = ["bg-slate-200", "bg-red-500", "bg-amber-500", "bg-emerald-600"][level]

    return (
        <div id={id} className="mt-2">
            <div aria-hidden="true" className="flex gap-1">
                {[1, 2, 3].map(step => <span key={step} className={`h-1.5 flex-1 rounded-full transition-colors ${step <= level ? barColor : "bg-slate-200"}`} />)}
            </div>
            <p aria-live="polite" className="mt-1.5 text-xs font-semibold text-slate-600">{levelText && <>Password strength: {levelText}</>}</p>
            <ul className="mt-1 space-y-1">
                {PASSWORD_RULES.map(rule => {
                    const ok = rule.test(password)
                    return (
                        <li key={rule.id} className={`flex items-center gap-1.5 text-xs ${ok ? "text-emerald-700" : "text-slate-500"}`}>
                            {ok ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-slate-300 mx-1" />}
                            {rule.label}<span className="sr-only">{ok ? " (done)" : " (not yet)"}</span>
                        </li>
                    )
                })}
                <li className="text-xs text-slate-500">12 or more characters makes it stronger.</li>
            </ul>
        </div>
    )
}

export function SubmitButton({ pending, children, pendingText }: { pending: boolean; children: ReactNode; pendingText: string }) {
    return (
        <button
            type="submit"
            disabled={pending}
            aria-disabled={pending}
            className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-secondary disabled:cursor-wait disabled:opacity-70 md:text-base ${focusRing}`}
        >
            {pending && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
            {pending ? pendingText : children}
        </button>
    )
}

export function FormAlert({ tone, children }: { tone: "error" | "success" | "info"; children: ReactNode }) {
    const styles = {
        error: "border-red-200 bg-red-50 text-red-800",
        success: "border-emerald-200 bg-emerald-50 text-emerald-900",
        info: "border-orange-200 bg-orange-50 text-secondary",
    }[tone]
    const Icon = tone === "error" ? AlertCircle : tone === "success" ? CheckCircle2 : Info
    return (
        <div role={tone === "error" ? "alert" : "status"} className={`flex items-start gap-2.5 rounded-xl border p-3 text-sm leading-relaxed ${styles}`}>
            <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="min-w-0">{children}</div>
        </div>
    )
}

// Placeholder until auth is connected. Waits a moment so loading states can be seen.
export const demoSubmit = () => new Promise(resolve => setTimeout(resolve, 700))
