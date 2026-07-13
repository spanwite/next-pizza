"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { ingredients } from "@/lib/mock-data"

interface IngredientsFilterProps {
  selectedIngredients: string[]
  onIngredientToggle: (ingredientId: string) => void
}

const INITIAL_VISIBLE_COUNT = 6

export function IngredientsFilter({
  selectedIngredients,
  onIngredientToggle,
}: IngredientsFilterProps) {
  const [showAll, setShowAll] = useState(false)

  const visibleIngredients = showAll
    ? ingredients
    : ingredients.slice(0, INITIAL_VISIBLE_COUNT)

  return (
    <div className="space-y-2">
      <h3 className="font-medium">Ингредиенты</h3>
      <div className="space-y-2">
        {visibleIngredients.map((ingredient) => (
          <div key={ingredient.id} className="flex items-center space-x-2">
            <Checkbox
              id={`ingredient-${ingredient.id}`}
              checked={selectedIngredients.includes(ingredient.id)}
              onCheckedChange={() => onIngredientToggle(ingredient.id)}
            />
            <Label
              htmlFor={`ingredient-${ingredient.id}`}
              className="cursor-pointer text-sm font-normal"
            >
              {ingredient.name}
            </Label>
          </div>
        ))}
      </div>
      {ingredients.length > INITIAL_VISIBLE_COUNT && (
        <Button
          variant="ghost"
          size="sm"
          className="text-primary"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Скрыть" : "Показать все"}
        </Button>
      )}
    </div>
  )
}
