import { Link, useParams } from 'react-router-dom'
import { useStorageKey, STORAGE_KEYS } from '../lib/useStorageKey'
import { OrderTracker } from '../components/OrderTracker'
import type { Order } from '../types'

export function TrackOrderPage() {
  const { orderId } = useParams()
  const orders = useStorageKey<Order[]>(STORAGE_KEYS.ORDERS, [])

  const order =
    orderId != null ? orders.find((o) => o.id === orderId) ?? null : null

  if (!orderId || !order) {
    return (
      <main className="content">
        <h1 className="pageTitle">Трекинг</h1>
        <p className="pageLead">Заказ не найден.</p>
        <Link className="btnPrimary emptyStateCta" to="/orders">
          К заказам
        </Link>
      </main>
    )
  }

  return (
    <main className="content trackPage">
      <h1 className="pageTitle">Статус заказа</h1>
      <p className="pageLead">
        Обновляется автоматически, когда повар меняет этап — даже из другой
        вкладки.
      </p>
      <OrderTracker order={order} />
      <div className="trackActions">
        <Link className="btnGhost" to="/orders">
          Все заказы
        </Link>
      </div>
    </main>
  )
}
