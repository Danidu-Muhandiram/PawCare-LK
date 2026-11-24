"use client"

import { useState, type FormEvent } from "react"
import type { z } from "zod"
import { toFieldErrors, type FieldErrors } from "@/lib/form"

// Small form helper: keeps values, checks them with a zod schema on submit,
// and re-checks a field as soon as the user fixes it.
export function useZodForm<S extends z.ZodType, V extends Record<string, string>>(schema: S, initial: V) {
    const [values, setValues] = useState<V>(initial)
    const [errors, setErrors] = useState<FieldErrors>({})
    const [pending, setPending] = useState(false)

    const setValue = (name: keyof V & string, value: string) => {
        const next = { ...values, [name]: value }
        setValues(next)
        // Only re-check fields that are already showing an error
        if (errors[name] || (name === "password" && errors.confirmPassword)) {
            const result = schema.safeParse(next)
            const fresh = result.success ? {} : toFieldErrors(result.error)
            setErrors(prev => {
                const updated = { ...prev }
                for (const key of [name, "confirmPassword"]) {
                    if (prev[key]) {
                        if (fresh[key]) updated[key] = fresh[key]
                        else delete updated[key]
                    }
                }
                return updated
            })
        }
    }

    const field = (name: keyof V & string) => ({
        name,
        value: values[name],
        error: errors[name],
        onChange: (event: { target: { value: string } }) => setValue(name, event.target.value),
    })

    // Wraps the submit handler: validates first, then runs onValid with the parsed data
    const handleSubmit = (onValid: (data: z.infer<S>) => Promise<void>) => async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (pending) return
        const formEl = event.currentTarget
        const result = schema.safeParse(values)
        if (!result.success) {
            setErrors(toFieldErrors(result.error))
            // Move focus to the first field with a problem
            requestAnimationFrame(() => formEl.querySelector<HTMLElement>("[aria-invalid='true']")?.focus())
            return
        }
        setErrors({})
        setPending(true)
        try {
            await onValid(result.data)
        } finally {
            setPending(false)
        }
    }

    return { values, errors, pending, field, setErrors, handleSubmit }
}
