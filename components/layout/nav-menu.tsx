"use client"

import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { useHash } from "@/hooks/useHash"

const items = [
  { title: "Пиццы", value: "pizzas" },
  { title: "Комбо", value: "combos" },
  { title: "Закуски", value: "snacks" },
  { title: "Напитки", value: "drinks" },
  { title: "Десерты", value: "desserts" },
  { title: "Соусы", value: "sauses" },
]

export function NavMenu() {
  const hash = useHash()
  console.log("🚀 hash:", hash)

  return (
    <NavigationMenu>
      <NavigationMenuList className="flex-wrap justify-start max-sm:hidden">
        {items.map((item) => {
          const href = `#${item.value}`
          const isActive = hash === href

          return (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuLink
                render={
                  <Link
                    href={href}
                    data-active={isActive ? true : undefined}
                    className={cn(
                      "data-[active=true]:font-bold",
                      "whitespace-nowrap"
                    )}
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
