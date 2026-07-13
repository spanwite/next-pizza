import type { Pizza } from "@/types"
import { PizzaCard } from "@/components/pizza-card"
import { Button } from "@/components/ui/button"

interface PizzaGridProps {
  pizzas: Pizza[]
}

export function PizzaGrid({ pizzas }: PizzaGridProps) {
  if (pizzas.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4">
        <p className="text-lg text-muted-foreground">
          Нет пицц, соответствующих фильтрам
        </p>
        <Button
          variant="outline"
          onClick={() => {
            window.history.pushState({}, "", window.location.pathname)
            window.dispatchEvent(new PopStateEvent("popstate"))
          }}
        >
          Сбросить фильтры
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {pizzas.map((pizza) => (
        <PizzaCard key={pizza.id} pizza={pizza} />
      ))}
    </div>
  )
}
