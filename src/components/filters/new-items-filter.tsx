"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

interface NewItemsFilterProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

export function NewItemsFilter({ checked, onChange }: NewItemsFilterProps) {
  return (
    <div className="flex items-center space-x-2">
      <Checkbox
        id="new-items"
        checked={checked}
        onCheckedChange={(checked) => onChange(checked as boolean)}
      />
      <Label htmlFor="new-items" className="cursor-pointer font-normal">
        Новинки
      </Label>
    </div>
  )
}
