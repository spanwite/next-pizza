import Link from "next/link"
import { Button } from "../ui/button"
import { ArrowRight, Pizza, Search, ShoppingCart, User } from "lucide-react"
import { Separator } from "../ui/separator"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"

export function Header() {
  return (
    <header className="sticky top-0 z-10 h-(--header-height) border-b border-input bg-background">
      <div className="container mx-auto flex h-full items-center justify-between gap-3 px-4">
        <Logo />
        <SearchInput />
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <User />
            <span className="max-sm:hidden">Профиль</span>
          </Button>
          <CartButton sum={1000} count={3} />
        </div>
      </div>
    </header>
  )
}

function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5">
      <Pizza className="text-primary" size={40} />
      <div className="max-sm:sr-only">
        <h1 className="text-2xl leading-none font-black whitespace-nowrap uppercase">
          Next Pizza
        </h1>
        <p className="text-sm leading-none whitespace-nowrap text-muted-foreground">
          вкусней уже некуда
        </p>
      </div>
    </Link>
  )
}

function CartButton({ sum, count }: { sum?: number; count?: number }) {
  if (!sum || !count) {
    return (
      <Button variant="outline" size="icon">
        <ShoppingCart />
      </Button>
    )
  }
  return (
    <Button
      className="group relative gap-2 font-bold"
      aria-label="Перейти в корзину"
    >
      <span className="flex items-center gap-0.5 max-sm:hidden">₽ {sum}</span>
      <Separator
        orientation="vertical"
        className="my-1.5 opacity-35 max-sm:hidden"
      />
      <span className="flex items-center gap-1 transition-opacity group-hover:opacity-0">
        <ShoppingCart className="inline size-3.5" strokeWidth={2.5} /> {count}
      </span>
      <ArrowRight className="absolute right-5 -translate-x-2 opacity-0 duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
    </Button>
  )
}

function SearchInput() {
  return (
    <InputGroup className="max-w-md">
      <InputGroupInput placeholder="Поиск пиццы..." />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
    </InputGroup>
  )
}
