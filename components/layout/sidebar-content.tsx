"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { PriceFilter } from "@/components/filters/price-filter"
import { IngredientsFilter } from "@/components/filters/ingredients-filter"
import { DoughTypeFilter } from "@/components/filters/dough-type-filter"
import { NewItemsFilter } from "@/components/filters/new-items-filter"
import { CustomPizzaFilter } from "@/components/filters/custom-pizza-filter"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { FilterState } from "@/types"
import { formSearchParamsUrl } from "@/lib/utils"

const DEFAULT_FILTERS: FilterState = {
  priceFrom: "",
  priceTo: "",
  ingredients: [],
  doughType: "",
  onlyNew: false,
  onlyCustomizable: false,
}

interface SidebarContentProps {
  onApply?: () => void
  onReset?: () => void
}

export function SidebarContent({ onApply, onReset }: SidebarContentProps) {
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)

  // Read filters from URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())
    setFilters({
      priceFrom: params.get("priceFrom") || "",
      priceTo: params.get("priceTo") || "",
      ingredients: params.get("ingredients")?.split(",").filter(Boolean) || [],
      doughType: (params.get("doughType") as FilterState["doughType"]) || "",
      onlyNew: params.get("onlyNew") === "true",
      onlyCustomizable: params.get("onlyCustomizable") === "true",
    })
  }, [searchParams])

  const updateFilter = (
    key: keyof FilterState,
    value: FilterState[keyof FilterState]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const hasPriceError = () => {
    if (!filters.priceFrom || !filters.priceTo) return false
    const from = parseFloat(filters.priceFrom)
    const to = parseFloat(filters.priceTo)
    return !isNaN(from) && !isNaN(to) && from > to
  }

  const handleApply = () => {
    if (hasPriceError()) return

    const searchParams = new URLSearchParams()
    if (filters.priceFrom) searchParams.set("priceFrom", filters.priceFrom)
    if (filters.priceTo) searchParams.set("priceTo", filters.priceTo)
    if (filters.ingredients.length > 0)
      searchParams.set("ingredients", filters.ingredients.join(","))
    if (filters.doughType) searchParams.set("doughType", filters.doughType)
    if (filters.onlyNew) searchParams.set("onlyNew", "true")
    if (filters.onlyCustomizable) searchParams.set("onlyCustomizable", "true")

    const newUrl = formSearchParamsUrl({ searchParams })

    window.history.pushState({}, "", newUrl)
    window.dispatchEvent(new PopStateEvent("popstate"))
    onApply?.()
  }

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS)
    window.history.pushState({}, "", window.location.pathname)
    window.dispatchEvent(new PopStateEvent("popstate"))
    onReset?.()
  }

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Фильтры</h2>

      <PriceFilter
        priceFrom={filters.priceFrom}
        priceTo={filters.priceTo}
        onPriceFromChange={(value) => updateFilter("priceFrom", value)}
        onPriceToChange={(value) => updateFilter("priceTo", value)}
      />

      <Separator />

      <IngredientsFilter
        selectedIngredients={filters.ingredients}
        onIngredientToggle={(id) => {
          const newIngredients = filters.ingredients.includes(id)
            ? filters.ingredients.filter((i) => i !== id)
            : [...filters.ingredients, id]
          updateFilter("ingredients", newIngredients)
        }}
      />

      <Separator />

      <DoughTypeFilter
        value={filters.doughType}
        onChange={(value) => updateFilter("doughType", value)}
      />

      <Separator />

      <div className="space-y-2">
        <h3 className="font-medium">Дополнительно</h3>
        <NewItemsFilter
          checked={filters.onlyNew}
          onChange={(checked) => updateFilter("onlyNew", checked)}
        />
        <CustomPizzaFilter
          checked={filters.onlyCustomizable}
          onChange={(checked) => updateFilter("onlyCustomizable", checked)}
        />
      </div>

      <Separator />

      {/* Footer with Apply/Reset buttons */}
      <div className="flex gap-2">
        <Button
          className="flex-1"
          onClick={handleApply}
          disabled={hasPriceError()}
        >
          Применить
        </Button>
        <Button variant="outline" className="flex-1" onClick={handleReset}>
          Сбросить
        </Button>
      </div>
    </div>
  )
}
