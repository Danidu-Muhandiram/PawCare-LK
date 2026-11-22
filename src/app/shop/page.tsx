import { ShopClient } from "./ShopClient"
import { getProducts } from "@/server/queries/products"

// Refresh the product list from the DB at most once a minute
export const revalidate = 60

export default async function ShopPage() {
    const products = await getProducts()
    return <ShopClient products={products} />
}
