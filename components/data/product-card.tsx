import type { Product } from "@/types"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from "next/image"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card>
      <CardContent>
        <Image
          width={212}
          height={212}
          src={product.image}
          alt={product.name}
          className="mx-auto -mb-2 object-cover"
        />
      </CardContent>
      <CardHeader className="mb-auto">
        <div className="mb-2 flex items-center gap-1">
          <Badge variant="outline">Собрать</Badge>
          <Badge variant="secondary">Новинка</Badge>
        </div>
        <CardTitle className="text-xl font-bold">{product.name}</CardTitle>
        {product.description && (
          <CardDescription>{product.description}</CardDescription>
        )}
      </CardHeader>
      <CardFooter>
        <p className="text-xl font-bold">от {product.price} ₽</p>
      </CardFooter>
    </Card>
  )
}
