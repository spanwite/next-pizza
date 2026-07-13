"use client"

import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

const items = [
  { title: "Все", value: null },
  { title: "Мясные", value: "meat" },
  { title: "Острые", value: "spicy" },
  { title: "Сладкие", value: "sweet" },
  { title: "Вегетарианские", value: "vegetarian" },
  { title: "С курицей", value: "chicken" },
]

export function NavMenu() {
  const searchParams = useSearchParams()
  const currentCategory = searchParams.get("category")

  return (
    <NavigationMenu>
      <NavigationMenuList className="flex-wrap justify-start max-sm:hidden">
        {items.map((item) => {
          const href = item.value ? `/?category=${item.value}` : "/"
          const isActive = item.value
            ? currentCategory === item.value
            : !currentCategory

          return (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuLink
                render={
                  <Link
                    href={href}
                    className={cn(isActive && "font-bold", "whitespace-nowrap")}
                  >
                    {item.title}
                  </Link>
                }
              />
            </NavigationMenuItem>
          )
        })}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
