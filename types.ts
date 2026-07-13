export type OptionItem = {
  label: string
  value: string
}

export type Ingredient = {
  id: string
  name: string
  icon?: string
}

export type DoughType = "thin" | "traditional"

export type Product = {
  id: string
  name: string
  price: number
  image: string
  description?: string
  isNew?: boolean
  isCustomizable?: boolean
}

export type Pizza = {
  id: string
  name: string
  price: number
  image: string
  ingredients: string[] // ingredient IDs
  doughType: DoughType
  isNew: boolean
  isCustomizable: boolean
  description?: string
}

export type FilterState = {
  priceFrom: string
  priceTo: string
  ingredients: string[] // ingredient IDs
  doughType: DoughType | ""
  onlyNew: boolean
  onlyCustomizable: boolean
}
