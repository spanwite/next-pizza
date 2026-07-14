import 'dotenv/config';
import { db } from './db';

const ingredients = [
  { id: "cheese", name: "Сыр" },
  { id: "mozzarella", name: "Моцарелла" },
  { id: "parmesan", name: "Пармезан" },
  { id: "tomato", name: "Томатный соус" },
  { id: "cream", name: "Сливочный соус" },
  { id: "pepperoni", name: "Пепперони" },
  { id: "ham", name: "Ветчина" },
  { id: "bacon", name: "Бекон" },
  { id: "mushrooms", name: "Шампиньоны" },
  { id: "olives", name: "Оливки" },
  { id: "onion", name: "Лук" },
  { id: "pepper", name: "Сладкий перец" },
  { id: "pineapple", name: "Ананас" },
  { id: "shrimp", name: "Креветки" },
  { id: "basil", name: "Базилик" },
  { id: "garlic", name: "Чеснок" },
]

const pizzas = [
  {
    id: "margherita",
    name: "Маргарита",
    price: 450,
    image: "https://media.dodostatic.net/image/r:1875x1875/019ca92fe44576158469832f69b1279e.webp",
    doughType: "thin",
    isNew: false,
    isCustomizable: true,
    description: "Классическая пицца с томатным соусом и моцареллой",
    ingredientIds: ["tomato", "mozzarella", "basil"],
  },
  {
    id: "pepperoni",
    name: "Пепперони",
    price: 550,
    image: "/pizzas/pepperoni.jpg",
    doughType: "thin",
    isNew: false,
    isCustomizable: true,
    ingredientIds: ["tomato", "mozzarella", "pepperoni"],
  },
  {
    id: "four-cheese",
    name: "Четыре сыра",
    price: 650,
    image: "/pizzas/four-cheese.jpg",
    doughType: "traditional",
    isNew: false,
    isCustomizable: true,
    ingredientIds: ["mozzarella", "parmesan", "cheese"],
  },
  {
    id: "hawaiian",
    name: "Гавайская",
    price: 600,
    image: "/pizzas/hawaiian.jpg",
    doughType: "traditional",
    isNew: false,
    isCustomizable: true,
    ingredientIds: ["tomato", "mozzarella", "ham", "pineapple"],
  },
  {
    id: "bbq-bacon",
    name: "Барбекю с беконом",
    price: 680,
    image: "/pizzas/bbq-bacon.jpg",
    doughType: "traditional",
    isNew: true,
    isCustomizable: true,
    ingredientIds: ["cream", "mozzarella", "bacon", "onion"],
  },
  {
    id: "mushroom",
    name: "Грибная",
    price: 520,
    image: "/pizzas/mushroom.jpg",
    doughType: "thin",
    isNew: false,
    isCustomizable: true,
    ingredientIds: ["cream", "mozzarella", "mushrooms", "garlic"],
  },
  {
    id: "seafood",
    name: "Морская",
    price: 750,
    image: "/pizzas/seafood.jpg",
    doughType: "thin",
    isNew: true,
    isCustomizable: false,
    ingredientIds: ["cream", "mozzarella", "shrimp"],
  },
  {
    id: "veggie",
    name: "Вегетарианская",
    price: 580,
    image: "/pizzas/veggie.jpg",
    doughType: "traditional",
    isNew: false,
    isCustomizable: true,
    ingredientIds: ["tomato", "mozzarella", "pepper", "olives", "onion", "basil"],
  },
  {
    id: "meat",
    name: "Мясная",
    price: 700,
    image: "/pizzas/meat.jpg",
    doughType: "traditional",
    isNew: true,
    isCustomizable: false,
    ingredientIds: ["tomato", "mozzarella", "pepperoni", "ham", "bacon"],
  },
  {
    id: "truffle",
    name: "Трюфельная",
    price: 850,
    image: "/pizzas/truffle.jpg",
    doughType: "thin",
    isNew: true,
    isCustomizable: false,
    ingredientIds: ["cream", "mozzarella", "mushrooms", "garlic"],
  },
]

async function main() {
  console.log("🌱 Starting seed...")

  // Clear existing data - use where({}).delete() syntax
  console.log("🧹 Cleaning up existing data...")
  await db.orm.public.PizzaIngredient.where({}).deleteAll()
  await db.orm.public.Pizza.where({}).deleteAll()
  await db.orm.public.Ingredient.where({}).deleteAll()

  // Seed ingredients
  console.log("📦 Seeding ingredients...")
  await db.orm.public.Ingredient.createAll(ingredients)
  console.log(`✅ Created ${ingredients.length} ingredients`)

  // Seed pizzas and their ingredients
  console.log("🍕 Seeding pizzas...")
  for (const pizza of pizzas) {
    const { ingredientIds, ...pizzaData } = pizza

    // Create pizza
    await db.orm.public.Pizza.create(pizzaData)

    // Create PizzaIngredient junction records
    for (const ingredientId of ingredientIds) {
      await db.orm.public.PizzaIngredient.create({
        pizzaId: pizza.id,
        ingredientId: ingredientId,
      })
    }
  }
  console.log(`✅ Created ${pizzas.length} pizzas with their ingredients`)

  console.log("✨ Seed completed successfully!")
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:")
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.runtime().close()
  })
