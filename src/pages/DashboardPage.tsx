import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useStorageKey, STORAGE_KEYS } from '../lib/useStorageKey'
import type { Order } from '../types'

export function DashboardPage() {
  const orders = useStorageKey<Order[]>(STORAGE_KEYS.ORDERS, [])

  const active = useMemo(
    () => orders.filter((o) => o.status !== 'Delivered').length,
    [orders],
  )
  const done = useMemo(
    () => orders.filter((o) => o.status === 'Delivered').length,
    [orders],
  )

  return (
    <main className="content dashboardPage">
      <h1 className="pageTitle">Дашборд клиента</h1>
      <p className="pageLead">
        Краткая сводка по вашим заказам в этом браузере (localStorage).
      </p>
      <div className="dashboardGrid">
        <div className="dashboardCard glassCard">
          <div className="dashboardLabel">Всего заказов</div>
          <div className="dashboardValue tabularMetrics">{orders.length}</div>
        </div>
        <div className="dashboardCard glassCard">
          <div className="dashboardLabel">В работе</div>
          <div className="dashboardValue tabularMetrics">{active}</div>
        </div>
        <div className="dashboardCard glassCard">
          <div className="dashboardLabel">Доставлено</div>
          <div className="dashboardValue tabularMetrics">{done}</div>
        </div>
      </div>
      <div className="dashboardLinks">
        <Link className="btnPrimary" to="/orders">
          Открыть заказы
        </Link>
        <Link className="btnGhost" to="/holidays">
          ИИ‑праздники
        </Link>
      </div>
    </main>
  )
}
