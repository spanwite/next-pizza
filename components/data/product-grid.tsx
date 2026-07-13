import { Button } from "@/components/ui/button"
import { Product } from "@/types"
import { ProductCard } from "./product-card"

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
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
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  )
}
