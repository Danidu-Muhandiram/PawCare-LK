import { z } from "zod"
import { phone } from "./common"

const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address"))

// Rules shown as hints on the register and reset pages
export const PASSWORD_RULES = [
    { id: "length", label: "At least 8 characters", test: (value: string) => value.length >= 8 },
    { id: "letter", label: "At least one letter", test: (value: string) => /[a-z]/i.test(value) },
    { id: "number", label: "At least one number", test: (value: string) => /\d/.test(value) },
] as const

const newPassword = z
    .string()
    .max(128, "Password is too long")
    .refine(value => PASSWORD_RULES.every(rule => rule.test(value)), "Use at least 8 characters with a letter and a number")

export const loginInput = z.object({
    email,
    password: z.string().min(1, "Enter your password"),
})

export const registerInput = z.object({
    name: z.string().trim().min(2, "Enter your name").max(80),
    email,
    // Empty field is fine, otherwise it must be a valid Sri Lankan number
    phone: z.union([z.literal(""), phone]).optional(),
    password: newPassword,
})

export const forgotPasswordInput = z.object({ email })

export const resetPasswordInput = z
    .object({
        password: newPassword,
        confirmPassword: z.string().min(1, "Type your new password again"),
    })
    .refine(data => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    })

export const changePasswordInput = z
    .object({
        currentPassword: z.string().min(1, "Enter your current password"),
        password: newPassword,
        confirmPassword: z.string().min(1, "Type your new password again"),
    })
    .refine(data => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    })
    .refine(data => data.password !== data.currentPassword, {
        message: "Choose a password different from your current one",
        path: ["password"],
    })

export type LoginInput = z.infer<typeof loginInput>
export type RegisterInput = z.infer<typeof registerInput>
