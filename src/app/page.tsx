import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { TopCategories } from "@/components/home/TopCategories";
import { PopularProducts } from "@/components/home/PopularProducts";
import { Services } from "@/components/home/Services";
import { Footer } from "@/components/layout/Footer";
import { getProducts } from "@/server/queries/products";
import type { PetType, Product } from "@/lib/products";

// Refresh product data from the DB at most once a minute
export const revalidate = 60;

// Products shown in the hero. Falls back to the first product for that pet.
const HERO_PRODUCT_SLUGS = { dog: "drools-chicken-egg-adult", cat: "me-o-mackerel-adult" };

function pickProduct(products: Product[], slug: string, pet: PetType) {
  return products.find(p => p.slug === slug) ?? products.find(p => p.petTypes.includes(pet)) ?? products[0];
}

export default async function Home() {
  const products = await getProducts();
  const featured = {
    dog: pickProduct(products, HERO_PRODUCT_SLUGS.dog, "dog"),
    cat: pickProduct(products, HERO_PRODUCT_SLUGS.cat, "cat"),
  };

  return (
    <main className="min-h-screen">
      <Header />
      <Hero featured={featured} />
      <About />
      <TopCategories />
      <PopularProducts products={products} />
      <Services />
      <Footer />
    </main>
  );
}
