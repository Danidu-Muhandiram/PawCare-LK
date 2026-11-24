import { CheckoutForm } from "@/components/checkout/CheckoutForm"
import { getMyAddresses, requireUser } from "@/server/queries/account"

export default async function CheckoutPage() {
    // Guests log in first and come back here
    const user = await requireUser("/checkout")
    const addresses = await getMyAddresses()
    return <CheckoutForm user={{ name: user.name, email: user.email }} initialAddresses={addresses} />
}
