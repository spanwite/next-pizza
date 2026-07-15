import { ProductGrid } from "@/components/data/product-grid"
import { Navbar } from "@/components/layout/navbar"
import { Sidebar } from "@/components/layout/sidebar"
import { findProducts } from "@/lib/actions/find-products"
import { pizzas } from "@/lib/mock-data"
import Link from "next/link"

const sections = [
  { id: "pizzas", title: "Пиццы" },
  { id: "combos", title: "Комбо" },
  { id: "snacks", title: "Закуски" },
  { id: "drinks", title: "Напитки" },
  { id: "desserts", title: "Десерты" },
  { id: "sauses", title: "Соусы" },
]

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>
}) {
  const { query } = await searchParams
  const products = await findProducts({ query })
  console.log("🚀 products:", products);

  return (
    <div className="container mx-auto flex gap-6 px-4 py-4">
      <Sidebar />

      <main className="flex-1">
        <Navbar />

        <div className="space-y-10 *:scroll-mt-44">
          {sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="mb-4 text-2xl font-bold">
                <Link href={`#${section.id}`}>{section.title}</Link>
              </h2>
              <ProductGrid products={products} />
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
