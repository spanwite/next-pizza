"use client"

import { ProductGrid } from "@/components/data/product-grid"
import { Navbar } from "@/components/layout/navbar"
import { Sidebar } from "@/components/layout/sidebar"
import { pizzas } from "@/lib/mock-data"

export default function Page() {
  return (
    <div className="container mx-auto flex gap-6 px-4 py-4">
      {/* Sidebar - hidden on mobile */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1">
        {/* Sticky header with categories and sorting */}
        <Navbar />

        {/* Pizza grid with filtered pizzas */}
        <h2 className="mb-4 text-2xl font-bold">Пиццы</h2>
        <ProductGrid products={pizzas} />
      </main>
    </div>
  )
}
