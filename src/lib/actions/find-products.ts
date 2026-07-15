"use server"

import z from "zod"
import { productSortSchema, querySchema } from "../schemas"
import { db } from "@/prisma/db"

const findProductsSchema = z.object({
  query: querySchema,
  sort: productSortSchema,
})

export async function findProducts(
  data: z.input<typeof findProductsSchema> = {}
) {
  const { query, sort } = await findProductsSchema.parseAsync(data)

  // Build base query
  let productsQuery = db.orm.public.Product

  // Apply search filter only if query is provided and not empty
  if (query) {
    productsQuery = productsQuery.where((u) =>
      u.name.ilike(`%${query}%`)
    )
  }

  // Apply sorting
  if (sort) {
    switch (sort) {
      case "name_asc":
        productsQuery = productsQuery.orderBy((u) => u.name.asc())
        break
      case "name_desc":
        productsQuery = productsQuery.orderBy((u) => u.name.desc())
        break
    }
  }

  return await productsQuery.all()
}
