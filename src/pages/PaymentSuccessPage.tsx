import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useStorageKey, STORAGE_KEYS } from '../lib/useStorageKey'
import type { Order } from '../types'

export function PaymentSuccessPage() {
  const [params] = useSearchParams()
  const orderId = params.get('orderId')
  const orders = useStorageKey<Order[]>(STORAGE_KEYS.ORDERS, [])

  const order = useMemo(() => {
    if (!orderId) return null
    return orders.find((o) => o.id === orderId) ?? null
  }, [orderId, orders])

  return (
    <main className="content paymentSuccessPage">
      <div className="paymentSuccessCard glassCard">
        <div className="paymentSuccessIcon" aria-hidden="true">
          ✓
        </div>
        <h1 className="pageTitle paymentSuccessTitle">Оплата завершена</h1>
        <p className="pageLead paymentSuccessLead">
          {order
            ? `Заказ #${order.id.slice(0, 8)} принят. Повар получил уведомление.`
            : 'Заказ сохранён. Следите за статусом в разделе трекинга.'}
        </p>
        <div className="paymentSuccessActions">
          {orderId ? (
            <Link
              className="btnPrimary"
              to={`/track/${encodeURIComponent(orderId)}`}
            >
              Вернуться к трекингу
            </Link>
          ) : (
            <Link className="btnPrimary" to="/orders">
              Мои заказы
            </Link>
          )}
          <Link className="btnGhost" to="/">
            На главную
          </Link>
        </div>
      </div>
    </main>
  )
}
