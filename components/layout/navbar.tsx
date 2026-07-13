"use client"

import { PizzaSorting } from "@/components/filters/pizza-sorting"
import { NavMenu } from "@/components/layout/nav-menu"
import { SidebarContent } from "@/components/layout/sidebar-content"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import type { FilterState } from "@/types"
import { SlidersHorizontal } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"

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

export function Navbar() {
  const searchParams = useSearchParams()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [activeFilterCount, setActiveFilterCount] = useState(0)

  useEffect(() => {
    const filters = readFiltersFromParams(searchParams)
    setActiveFilterCount(countActiveFilters(filters))
  }, [searchParams])

  const handleSheetClose = () => {
    setSheetOpen(false)
  }

  return (
    <header className="sticky top-[calc(var(--header-height)+1rem)] z-10 mb-6 flex items-center justify-between gap-4 bg-background p-1">
      <Suspense fallback={<div>Loading...</div>}>
        <NavMenu />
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
                <SlidersHorizontal className="size-4" />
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
          <PizzaSorting />
        </Suspense>
      </div>
    </header>
  )
}
