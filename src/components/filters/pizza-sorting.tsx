"use client"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { formSearchParamsUrl } from "@/lib/utils"
import { useSearchParams, useRouter } from "next/navigation"
import { useCallback } from "react"

const items = [
  { label: "По популярности", value: null },
  { label: "По рейтингу", value: "rating" },
  { label: "По цене", value: "price" },
]

export function PizzaSorting() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const handleSortChange = useCallback(
    (value: string | null) => {
      const url = formSearchParamsUrl({
        name: "sort",
        value,
        searchParams,
      })
      router.push(url)
    },
    [searchParams, router]
  )

  const currentSort = searchParams.get("sort")

  return (
    <Select items={items} value={currentSort} onValueChange={handleSortChange}>
      <SelectTrigger className="w-full max-w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
