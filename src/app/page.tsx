import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { TopCategories } from "@/components/home/TopCategories";
import { PopularProducts } from "@/components/home/PopularProducts";
import { Services } from "@/components/home/Services";
import { Footer } from "@/components/layout/Footer";
import { getProducts } from "@/server/queries/products";
import type { Product } from "@/lib/products";

// Refresh product data from the DB at most once a minute
export const revalidate = 60;

// Products shown in the hero. Falls back to the first product in that category.
const HERO_PRODUCT_IDS = { dog: 106, cat: 102 };

function pickProduct(products: Product[], id: number, category: string) {
  return products.find(p => p.id === id) ?? products.find(p => p.category === category) ?? products[0];
}

export default async function Home() {
  const products = await getProducts();
  const featured = {
    dog: pickProduct(products, HERO_PRODUCT_IDS.dog, "Dog Food"),
    cat: pickProduct(products, HERO_PRODUCT_IDS.cat, "Cat Food"),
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
