import { useMemo, useState } from 'react'
import { useStorageKey, STORAGE_KEYS } from '../../lib/useStorageKey'
import {
  aggregateIngredientsForActiveOrders,
  formatPurchaseListLines,
} from '../../domain/purchases'
import type { IDish, Order } from '../../types'

export function ChefPurchasesPage() {
  const orders = useStorageKey<Order[]>(STORAGE_KEYS.ORDERS, [])
  const dishes = useStorageKey<IDish[]>(STORAGE_KEYS.DISHES, [])
  const [text, setText] = useState<string | null>(null)

  const aggregated = useMemo(
    () => aggregateIngredientsForActiveOrders(orders, dishes),
    [orders, dishes],
  )

  function handleGenerate() {
    const lines = formatPurchaseListLines(aggregated)
    const human = lines.join('\n')
    const summary = `Закупка (активные заказы): ${lines.length} позиций.\n${human}`
    setText(summary)
  }

  return (
    <main className="content chefPage">
      <h1 className="pageTitle">Повар · ИИ‑закупки</h1>
      <p className="pageLead">
        Суммируем ингредиенты по всем активным заказам (не Delivered) и
        формируем список закупки.
      </p>
      <div className="chefPurchases glassCard">
        <button className="btnPrimary" type="button" onClick={handleGenerate}>
          Сформировать закупку
        </button>
        {text ? (
          <pre className="chefPurchasePre">{text}</pre>
        ) : (
          <p className="pageLead chefPurchaseHint">
            Нажмите кнопку — появится текст вроде: «10 кг муки, 5 кг говядины»
            исходя из текущих порций.
          </p>
        )}
      </div>
    </main>
  )
}
