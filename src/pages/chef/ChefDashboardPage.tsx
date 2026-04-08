import { useMemo } from 'react'
import { useStorageKey, STORAGE_KEYS } from '../../lib/useStorageKey'
import { revenueDelivered } from '../../domain/orders'
import type { Order } from '../../types'

export function ChefDashboardPage() {
  const orders = useStorageKey<Order[]>(STORAGE_KEYS.ORDERS, [])
  const rev = useMemo(() => revenueDelivered(orders), [orders])
  const deliveredCount = useMemo(
    () => orders.filter((o) => o.status === 'Delivered').length,
    [orders],
  )

  return (
    <main className="content chefPage">
      <h1 className="pageTitle">Повар · Дашборд</h1>
      <p className="pageLead">
        Выручка считается автоматически: сумма всех заказов со статусом
        Delivered.
      </p>
      <div className="dashboardGrid">
        <div className="dashboardCard glassCard">
          <div className="dashboardLabel">Выручка (Delivered)</div>
          <div className="dashboardValue tabularMetrics">
            {new Intl.NumberFormat('ru-RU', {
              style: 'currency',
              currency: 'RUB',
              maximumFractionDigits: 0,
            }).format(rev)}
          </div>
        </div>
        <div className="dashboardCard glassCard">
          <div className="dashboardLabel">Доставлено заказов</div>
          <div className="dashboardValue tabularMetrics">{deliveredCount}</div>
        </div>
        <div className="dashboardCard glassCard">
          <div className="dashboardLabel">Всего в системе</div>
          <div className="dashboardValue tabularMetrics">{orders.length}</div>
        </div>
      </div>
    </main>
  )
}
