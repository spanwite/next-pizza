import z from "zod"

export const querySchema = z.string().max(100).trim().optional()

export const productSortSchema = z
  .enum(["price_asc", "price_desc", "name_asc", "name_desc"])
  .optional()
