import type { Pizza, FilterState } from "@/types"

export function filterPizzas(pizzas: Pizza[], filters: FilterState): Pizza[] {
  return pizzas.filter((pizza) => {
    // Price filter (AND logic)
    if (filters.priceFrom) {
      const minPrice = parseFloat(filters.priceFrom)
      if (!isNaN(minPrice) && pizza.price < minPrice) return false
    }
    if (filters.priceTo) {
      const maxPrice = parseFloat(filters.priceTo)
      if (!isNaN(maxPrice) && pizza.price > maxPrice) return false
    }

    // Ingredients filter (OR logic within ingredients)
    if (filters.ingredients.length > 0) {
      const hasMatchingIngredient = filters.ingredients.some((ingredientId) =>
        pizza.ingredients.includes(ingredientId)
      )
      if (!hasMatchingIngredient) return false
    }

    // Dough type filter (AND logic)
    if (filters.doughType && pizza.doughType !== filters.doughType) {
      return false
    }

    // New items filter (AND logic)
    if (filters.onlyNew && !pizza.isNew) {
      return false
    }

    // Custom pizza filter (AND logic)
    if (filters.onlyCustomizable && !pizza.isCustomizable) {
      return false
    }

    return true
  })
}
