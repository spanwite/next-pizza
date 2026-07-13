import type { Pizza } from "@/types"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

interface PizzaCardProps {
  pizza: Pizza
}

export function PizzaCard({ pizza }: PizzaCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative aspect-square bg-muted">
        <img
          src={pizza.image}
          alt={pizza.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute top-2 right-2 flex gap-1">
          {pizza.isNew && <Badge variant="secondary">Новинка</Badge>}
          {pizza.isCustomizable && <Badge variant="outline">Собрать</Badge>}
        </div>
      </div>
      <div className="p-4">
        <h3 className="mb-1 text-lg font-semibold">{pizza.name}</h3>
        {pizza.description && (
          <p className="mb-2 text-sm text-muted-foreground">
            {pizza.description}
          </p>
        )}
        <p className="text-xl font-bold">{pizza.price} ₽</p>
      </div>
    </Card>
  )
}
