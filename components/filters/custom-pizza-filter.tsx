"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

interface CustomPizzaFilterProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

export function CustomPizzaFilter({
  checked,
  onChange,
}: CustomPizzaFilterProps) {
  return (
    <div className="flex items-center space-x-2">
      <Checkbox
        id="custom-pizza"
        checked={checked}
        onCheckedChange={(checked) => onChange(checked as boolean)}
      />
      <Label htmlFor="custom-pizza" className="cursor-pointer font-normal">
        Можно собрать из нескольких частей
      </Label>
    </div>
  )
}
