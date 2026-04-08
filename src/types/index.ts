export type MenuCategory = 'classic' | 'diabetic' | 'salad'

export type ClientFitnessGoal = 'weight_loss' | 'mass_gain' | 'none'

export type Ingredient = {
  name: string
  amountPerPortion: number
  unit: 'kg' | 'g' | 'l' | 'pc'
}

export interface IDish {
  id: string
  name: string
  price: number
  image: string
  rating: number
  isHalal: boolean
  glycemicIndex: number
  category: MenuCategory
  /** Ккал на порцию */
  caloriesPerPortion: number
  /** Для ИИ: явно «тяжёлое» блюдо (курдюк и т.д.) */
  isHighCalorie: boolean
  /** 0–10 — насколько подходит под похудение */
  aiWeightLossScore: number
  /** 0–10 — насколько подходит под набор массы */
  aiMassGainScore: number
  ingredients: Ingredient[]
}

export type OrderStatus =
  | 'Pending'
  | 'Paid'
  | 'Preparing'
  | 'Ready'
  | 'Delivered'

export type OrderLine = {
  dishId: string
  dishName: string
  quantity: number
  unitPrice: number
}

export type Order = {
  id: string
  createdAt: number
  items: OrderLine[]
  total: number
  address: string
  status: OrderStatus
}
