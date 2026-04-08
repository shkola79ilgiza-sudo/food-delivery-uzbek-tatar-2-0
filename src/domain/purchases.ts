import type { IDish, Order, OrderStatus } from '../types'

const ACTIVE_STATUSES: OrderStatus[] = [
  'Pending',
  'Paid',
  'Preparing',
  'Ready',
]

export type AggregatedIngredient = {
  name: string
  unit: string
  totalAmount: number
}

export function aggregateIngredientsForActiveOrders(
  orders: Order[],
  dishes: IDish[],
): AggregatedIngredient[] {
  const dishMap = new Map(dishes.map((d) => [d.id, d]))
  const map = new Map<string, AggregatedIngredient>()

  for (const order of orders) {
    if (!ACTIVE_STATUSES.includes(order.status)) continue
    for (const line of order.items) {
      const dish = dishMap.get(line.dishId)
      if (!dish) continue
      for (const ing of dish.ingredients) {
        const amount = ing.amountPerPortion * line.quantity
        const key = `${ing.name}::${ing.unit}`
        const prev = map.get(key)
        if (!prev) {
          map.set(key, {
            name: ing.name,
            unit: ing.unit,
            totalAmount: amount,
          })
        } else {
          prev.totalAmount += amount
        }
      }
    }
  }

  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, 'ru'))
}

export function formatPurchaseListLines(items: AggregatedIngredient[]) {
  if (items.length === 0) {
    return ['Нет активных заказов — закупка не требуется.']
  }
  return items.map((i) => {
    const n = formatAmount(i.totalAmount)
    return `${i.name}: ${n} ${i.unit}`
  })
}

function formatAmount(n: number) {
  if (n >= 10) return String(Math.round(n * 10) / 10)
  return String(Math.round(n * 100) / 100)
}
