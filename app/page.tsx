"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Sorting } from "@/components/layout/sorting"
import { Categories } from "@/components/layout/categories"
import { Sidebar } from "@/components/sidebar"
import { pizzas } from "@/lib/mock-data"
import { filterPizzas } from "@/lib/filter-pizzas"
import type { FilterState } from "@/types"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { SidebarContent } from "@/components/sidebar-content"
import { SlidersHorizontal } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ProductGrid } from "@/components/data/product-grid"

const DEFAULT_FILTERS: FilterState = {
  priceFrom: "",
  priceTo: "",
  ingredients: [],
  doughType: "",
  onlyNew: false,
  onlyCustomizable: false,
}

function readFiltersFromParams(searchParams: URLSearchParams): FilterState {
  return {
    priceFrom: searchParams.get("priceFrom") || "",
    priceTo: searchParams.get("priceTo") || "",
    ingredients:
      searchParams.get("ingredients")?.split(",").filter(Boolean) || [],
    doughType:
      (searchParams.get("doughType") as FilterState["doughType"]) || "",
    onlyNew: searchParams.get("onlyNew") === "true",
    onlyCustomizable: searchParams.get("onlyCustomizable") === "true",
  }
}

function countActiveFilters(filters: FilterState): number {
  let count = 0
  if (filters.priceFrom) count++
  if (filters.priceTo) count++
  if (filters.ingredients.length > 0) count++
  if (filters.doughType) count++
  if (filters.onlyNew) count++
  if (filters.onlyCustomizable) count++
  return count
}

export default function Page() {
  const searchParams = useSearchParams()
  const [filteredPizzas, setFilteredPizzas] = useState(pizzas)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [activeFilterCount, setActiveFilterCount] = useState(0)

  useEffect(() => {
    const filters = readFiltersFromParams(searchParams)
    const filtered = filterPizzas(pizzas, filters)
    setFilteredPizzas(filtered)
    setActiveFilterCount(countActiveFilters(filters))
  }, [searchParams])

  const handleSheetClose = () => {
    setSheetOpen(false)
  }

  return (
    <div className="flex gap-6">
      {/* Sidebar - hidden on mobile */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1">
        {/* Sticky header with categories and sorting */}
        <div className="sticky top-[calc(var(--header-height)+1rem)] z-10 mb-6 flex items-center justify-between gap-4 bg-background">
          <Suspense fallback={<div>Loading...</div>}>
            <Categories />
          </Suspense>
          <div className="flex items-center gap-4">
            {/* Mobile filter button - shown only on mobile */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="relative md:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    {activeFilterCount > 0 && (
                      <Badge
                        variant="destructive"
                        className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center p-0 text-xs"
                      >
                        {activeFilterCount}
                      </Badge>
                    )}
                  </Button>
                }
              />
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <SidebarContent
                  onApply={handleSheetClose}
                  onReset={handleSheetClose}
                />
              </SheetContent>
            </Sheet>
            <Suspense fallback={<div>Loading...</div>}>
              <Sorting />
            </Suspense>
          </div>
        </div>

        {/* Pizza grid with filtered pizzas */}
        <h2 className="mb-4 text-2xl font-bold">Пиццы</h2>
        <ProductGrid products={filteredPizzas} />
      </main>
    </div>
  )
}
