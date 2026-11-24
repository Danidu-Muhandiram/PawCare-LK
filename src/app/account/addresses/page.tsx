import type { Metadata } from "next"
import { AddressBook } from "@/components/account/AddressBook"
import { SectionCard } from "@/components/account/OrderRow"
import { getMyAddresses } from "@/server/queries/account"

export const metadata: Metadata = { title: "Addresses" }

export default async function AddressesPage() {
    const addresses = await getMyAddresses()
    return (
        <SectionCard title="Delivery addresses">
            <AddressBook initialAddresses={addresses} />
        </SectionCard>
    )
}
