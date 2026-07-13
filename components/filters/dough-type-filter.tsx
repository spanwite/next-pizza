"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

interface DoughTypeFilterProps {
  value: string
  onChange: (value: string) => void
}

export function DoughTypeFilter({ value, onChange }: DoughTypeFilterProps) {
  return (
    <div className="space-y-2">
      <h3 className="font-medium">Тип теста</h3>
      <RadioGroup value={value} onValueChange={onChange}>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="thin" id="dough-thin" />
          <Label htmlFor="dough-thin" className="cursor-pointer font-normal">
            Тонкое
          </Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="traditional" id="dough-traditional" />
          <Label
            htmlFor="dough-traditional"
            className="cursor-pointer font-normal"
          >
            Традиционное
          </Label>
        </div>
      </RadioGroup>
    </div>
  )
}
