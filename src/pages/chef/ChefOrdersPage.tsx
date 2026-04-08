import { useStorageKey, STORAGE_KEYS } from '../../lib/useStorageKey'
import {
  advanceOrderStatus,
  updateOrderStatus,
} from '../../domain/orders'
import type { Order, OrderStatus } from '../../types'

export function ChefOrdersPage() {
  const orders = useStorageKey<Order[]>(STORAGE_KEYS.ORDERS, [])

  return (
    <main className="content chefPage">
      <h1 className="pageTitle">Повар · Заказы</h1>
      <p className="pageLead">
        Меняйте статусы — клиент увидит прогресс в трекере. Синхронизация между
        вкладками через `storage` + `fdos-storage`.
      </p>
      <div className="chefOrderList">
        {orders.length === 0 ? (
          <p className="pageLead">Заказов пока нет.</p>
        ) : (
          orders.map((o) => (
            <div key={o.id} className="chefOrderCard glassCard">
              <div className="chefOrderHead">
                <div className="tabularMetrics">#{o.id.slice(0, 8)}</div>
                <div className="chefOrderStatus">{o.status}</div>
                <div className="chefOrderTotal tabularMetrics">
                  {new Intl.NumberFormat('ru-RU', {
                    style: 'currency',
                    currency: 'RUB',
                    maximumFractionDigits: 0,
                  }).format(o.total)}
                </div>
              </div>
              <div className="chefOrderAddr">{o.address}</div>
              <ul className="chefOrderItems">
                {o.items.map((li) => (
                  <li key={`${o.id}-${li.dishId}`}>
                    {li.dishName} × {li.quantity}
                  </li>
                ))}
              </ul>
              <div className="chefOrderActions">
                <button
                  className="btnPrimary"
                  type="button"
                  onClick={() => advanceOrderStatus(o.id)}
                  disabled={o.status === 'Delivered'}
                >
                  {o.status === 'Delivered'
                    ? 'Завершён'
                    : o.status === 'Paid'
                      ? 'Готовить'
                      : 'Следующий этап'}
                </button>
                <select
                  className="checkoutInput chefStatusSelect"
                  value={o.status}
                  onChange={(e) =>
                    updateOrderStatus(o.id, e.target.value as OrderStatus)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Ready">Ready</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  )
}
