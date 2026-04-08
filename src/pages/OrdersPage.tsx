import { Link } from 'react-router-dom'
import { useStorageKey, STORAGE_KEYS } from '../lib/useStorageKey'
import { OrdersEmptyState } from '../components/OrdersEmptyState'
import type { Order } from '../types'

export function OrdersPage() {
  const orders = useStorageKey<Order[]>(STORAGE_KEYS.ORDERS, [])

  if (orders.length === 0) {
    return (
      <main className="content ordersPage">
        <h1 className="pageTitle">Заказы</h1>
        <p className="pageLead">
          Здесь появятся оформленные заказы после оплаты.
        </p>
        <OrdersEmptyState />
      </main>
    )
  }

  return (
    <main className="content ordersPage">
      <h1 className="pageTitle">Мои заказы</h1>
      <ul className="orderList">
        {orders.map((o) => (
          <li key={o.id} className="orderRow glassCard">
            <div>
              <div className="orderId tabularMetrics">
                #{o.id.slice(0, 8)}
              </div>
              <div className="orderMeta">{o.address}</div>
              <div className="orderMeta">
                {new Date(o.createdAt).toLocaleString('ru-RU')} · {o.status}
              </div>
            </div>
            <div className="orderTotals">
              <Link className="btnGhost" to={`/track/${encodeURIComponent(o.id)}`}>
                Трекинг
              </Link>
              <span className="orderSum tabularMetrics">
                {new Intl.NumberFormat('ru-RU', {
                  style: 'currency',
                  currency: 'RUB',
                  maximumFractionDigits: 0,
                }).format(o.total)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
