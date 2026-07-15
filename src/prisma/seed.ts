import "dotenv/config"
import { db } from "./db"

const ingredients = [
  { name: "Сыр" },
  { name: "Моцарелла" },
  { name: "Пармезан" },
  { name: "Томатный соус" },
  { name: "Сливочный соус" },
  { name: "Пепперони" },
  { name: "Ветчина" },
  { name: "Бекон" },
  { name: "Шампиньоны" },
  { name: "Оливки" },
  { name: "Лук" },
  { name: "Сладкий перец" },
  { name: "Ананас" },
  { name: "Креветки" },
  { name: "Базилик" },
  { name: "Чеснок" },
]

const categories = [{ name: "Пицца" }, { name: "Напитки" }, { name: "Закуски" }]

const products = [
  {
    name: "Маргарита",
    image:
      "https://media.dodostatic.net/image/r:1875x1875/019ca92fe44576158469832f69b1279e.webp",
    isNew: false,
    isCustomizable: true,
    description: "Классическая пицца с томатным соусом и моцареллой",
    categoryName: "Пицца",
    ingredientNames: ["Томатный соус", "Моцарелла", "Базилик"],
    items: [
      { price: 450, doughType: "thin", diameter: 30 },
      { price: 550, doughType: "thin", diameter: 35 },
      { price: 650, doughType: "thick", diameter: 30 },
      { price: 750, doughType: "thick", diameter: 35 },
    ],
  },
  {
    name: "Пепперони",
    image:
      "https://media.dodostatic.net/image/r:584x584/0198bf39dda97082912be8d1f3f2b233.webp",
    isNew: false,
    isCustomizable: true,
    categoryName: "Пицца",
    ingredientNames: ["Томатный соус", "Моцарелла", "Пепперони"],
    items: [
      { price: 550, doughType: "thin", diameter: 30 },
      { price: 650, doughType: "thin", diameter: 35 },
      { price: 750, doughType: "thick", diameter: 30 },
      { price: 850, doughType: "thick", diameter: 35 },
    ],
  },
  {
    name: "Четыре сыра",
    image:
      "https://media.dodostatic.net/image/r:584x584/0198bf40eb1171aabe90b1b3ce07c0c5.webp",
    isNew: false,
    isCustomizable: true,
    categoryName: "Пицца",
    ingredientNames: ["Моцарелла", "Пармезан", "Сыр"],
    items: [
      { price: 650, doughType: "thick", diameter: 30 },
      { price: 750, doughType: "thick", diameter: 35 },
    ],
  },
  {
    name: "Гавайская",
    image:
      "https://media.dodostatic.net/image/r:584x584/0198bf530345746e98039478001d5108.webp",
    isNew: false,
    isCustomizable: true,
    categoryName: "Пицца",
    ingredientNames: ["Томатный соус", "Моцарелла", "Ветчина", "Ананас"],
    items: [
      { price: 600, doughType: "thick", diameter: 30 },
      { price: 700, doughType: "thick", diameter: 35 },
      { price: 650, doughType: "thin", diameter: 30 },
      { price: 750, doughType: "thin", diameter: 35 },
    ],
  },
  {
    name: "Барбекю с беконом",
    image:
      "https://media.dodostatic.net/image/r:584x584/0198bf2cc87a79baa946c53b634615f4.webp",
    isNew: true,
    isCustomizable: true,
    categoryName: "Пицца",
    ingredientNames: ["Сливочный соус", "Моцарелла", "Бекон", "Лук"],
    items: [
      { price: 680, doughType: "thick", diameter: 30 },
      { price: 780, doughType: "thick", diameter: 35 },
    ],
  },
  {
    name: "Грибная",
    image:
      "https://media.dodostatic.net/image/r:584x584/019d393af27672229e382b37b1988f6c.webp",
    isNew: false,
    isCustomizable: true,
    categoryName: "Пицца",
    ingredientNames: ["Сливочный соус", "Моцарелла", "Шампиньоны", "Чеснок"],
    items: [
      { price: 520, doughType: "thin", diameter: 30 },
      { price: 620, doughType: "thin", diameter: 35 },
    ],
  },
  {
    name: "Морская",
    image:
      "https://media.dodostatic.net/image/r:584x584/019d393af27672229e382b37b1988f6c.webp",
    isNew: true,
    isCustomizable: false,
    categoryName: "Пицца",
    ingredientNames: ["Сливочный соус", "Моцарелла", "Креветки"],
    items: [
      { price: 750, doughType: "thin", diameter: 30 },
      { price: 850, doughType: "thin", diameter: 35 },
    ],
  },
  {
    name: "Вегетарианская",
    image:
      "https://media.dodostatic.net/image/r:584x584/019d393af27672229e382b37b1988f6c.webp",
    isNew: false,
    isCustomizable: true,
    categoryName: "Пицца",
    ingredientNames: [
      "Томатный соус",
      "Моцарелла",
      "Сладкий перец",
      "Оливки",
      "Лук",
      "Базилик",
    ],
    items: [
      { price: 580, doughType: "thick", diameter: 30 },
      { price: 680, doughType: "thick", diameter: 35 },
    ],
  },
  {
    name: "Мясная",
    image:
      "https://media.dodostatic.net/image/r:584x584/0198bf39dda97082912be8d1f3f2b233.webp",
    isNew: true,
    isCustomizable: false,
    categoryName: "Пицца",
    ingredientNames: [
      "Томатный соус",
      "Моцарелла",
      "Пепперони",
      "Ветчина",
      "Бекон",
    ],
    items: [
      { price: 700, doughType: "thick", diameter: 30 },
      { price: 800, doughType: "thick", diameter: 35 },
    ],
  },
  {
    name: "Трюфельная",
    image:
      "https://media.dodostatic.net/image/r:584x584/019d393af27672229e382b37b1988f6c.webp",
    isNew: true,
    isCustomizable: false,
    categoryName: "Пицца",
    ingredientNames: ["Сливочный соус", "Моцарелла", "Шампиньоны", "Чеснок"],
    items: [
      { price: 850, doughType: "thin", diameter: 30 },
      { price: 950, doughType: "thin", diameter: 35 },
    ],
  },
]

async function main() {
  console.log("🌱 Starting seed...")

  // Clear existing data in correct order (respecting foreign keys)
  console.log("🧹 Cleaning up existing data...")
  await db.orm.public.Ingredient.where({}).deleteAll()
  await db.orm.public.ProductIngredient.where({}).deleteAll()
  await db.orm.public.ProductItem.where({}).deleteAll()
  await db.orm.public.Product.where({}).deleteAll()
  await db.orm.public.Category.where({}).deleteAll()
  await db.orm.public.CartItemIngredient.where({}).deleteAll()
  await db.orm.public.CartItem.where({}).deleteAll()
  await db.orm.public.Cart.where({}).deleteAll()
  await db.orm.public.Order.where({}).deleteAll()
  await db.orm.public.VerificationCode.where({}).deleteAll()
  await db.orm.public.User.where({}).deleteAll()

  // Seed ingredients
  console.log("📦 Seeding ingredients...")
  const createdIngredients =
    await db.orm.public.Ingredient.createAll(ingredients)
  console.log(`✅ Created ${createdIngredients.length} ingredients`)

  // Seed categories
  console.log("📂 Seeding categories...")
  const createdCategories = await db.orm.public.Category.createAll(categories)
  console.log(`✅ Created ${createdCategories.length} categories`)

  // Create a map for easy lookup
  const ingredientMap = new Map(
    createdIngredients.map((ing) => [ing.name, ing])
  )
  const categoryMap = new Map(createdCategories.map((cat) => [cat.name, cat]))

  // Seed products with their items and ingredients
  console.log("🍕 Seeding products...")
  for (const productData of products) {
    const { ingredientNames, items, categoryName, ...productInfo } = productData

    // Find category
    const category = categoryMap.get(categoryName)
    if (!category) {
      throw new Error(`Category "${categoryName}" not found`)
    }

    // Create product
    const product = await db.orm.public.Product.create({
      ...productInfo,
      categoryId: category.id,
    })

    // Create product ingredients
    for (const ingredientName of ingredientNames) {
      const ingredient = ingredientMap.get(ingredientName)
      if (!ingredient) {
        throw new Error(`Ingredient "${ingredientName}" not found`)
      }
      await db.orm.public.ProductIngredient.create({
        productId: product.id,
        ingredientId: ingredient.id,
      })
    }

    // Create product items (variants)
    for (const item of items) {
      await db.orm.public.ProductItem.create({
        productId: product.id,
        price: item.price,
        doughType: item.doughType as any,
        diameter: item.diameter,
      })
    }
  }

  console.log(
    `✅ Created ${products.length} products with their items and ingredients`
  )

  console.log("✨ Seed completed successfully!")
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:")
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.close()
  })
