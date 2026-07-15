"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useMemo } from "react"

interface PriceFilterProps {
  priceFrom: string
  priceTo: string
  onPriceFromChange: (value: string) => void
  onPriceToChange: (value: string) => void
}

export function PriceFilter({
  priceFrom,
  priceTo,
  onPriceFromChange,
  onPriceToChange,
}: PriceFilterProps) {
  const hasError = useMemo(() => {
    if (!priceFrom || !priceTo) return false
    const from = parseFloat(priceFrom)
    const to = parseFloat(priceTo)
    return !isNaN(from) && !isNaN(to) && from > to
  }, [priceFrom, priceTo])

  return (
    <div className="space-y-2">
      <h3 className="font-medium">Цена</h3>
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <Label htmlFor="price-from" className="text-xs text-muted-foreground">
            От
          </Label>
          <Input
            id="price-from"
            type="number"
            placeholder="0"
            value={priceFrom}
            onChange={(e) => onPriceFromChange(e.target.value)}
            min={0}
            className={hasError ? "border-destructive" : ""}
          />
        </div>
        <span className="pt-5">—</span>
        <div className="flex-1">
          <Label htmlFor="price-to" className="text-xs text-muted-foreground">
            До
          </Label>
          <Input
            id="price-to"
            type="number"
            placeholder="9999"
            value={priceTo}
            onChange={(e) => onPriceToChange(e.target.value)}
            min={0}
            className={hasError ? "border-destructive" : ""}
          />
        </div>
      </div>
      {hasError && (
        <p className="text-sm text-destructive">
          Минимальная цена не может быть больше максимальной
        </p>
      )}
    </div>
  )
}
