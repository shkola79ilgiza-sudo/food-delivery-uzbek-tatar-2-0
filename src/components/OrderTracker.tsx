import type { Order, OrderStatus } from '../types'

const STEPS: OrderStatus[] = [
  'Pending',
  'Paid',
  'Preparing',
  'Ready',
  'Delivered',
]

const LABELS: Record<OrderStatus, string> = {
  Pending: 'Ожидает оплаты',
  Paid: 'Оплачено',
  Preparing: 'Готовится',
  Ready: 'У курьера',
  Delivered: 'Доставлено',
}

type OrderTrackerProps = {
  order: Order
}

export function OrderTracker({ order }: OrderTrackerProps) {
  const idx = Math.max(0, STEPS.indexOf(order.status))
  const pct = ((idx + 1) / STEPS.length) * 100

  return (
    <div className="orderTracker glassCard">
      <div className="orderTrackerTop">
        <div>
          <div className="orderTrackerId tabularMetrics">
            Заказ #{order.id.slice(0, 8)}
          </div>
          <div className="orderTrackerStatus">{LABELS[order.status]}</div>
        </div>
        <div className="orderTrackerSum tabularMetrics">
          {new Intl.NumberFormat('ru-RU', {
            style: 'currency',
            currency: 'RUB',
            maximumFractionDigits: 0,
          }).format(order.total)}
        </div>
      </div>
      <div className="orderTrackerBar" aria-hidden="true">
        <div className="orderTrackerBarFill" style={{ width: `${pct}%` }} />
      </div>
      <ol className="orderTrackerSteps">
        {STEPS.map((s, i) => (
          <li
            key={s}
            className={
              i <= idx
                ? 'orderTrackerStep isDone'
                : 'orderTrackerStep isPending'
            }
          >
            <span className="orderTrackerDot" />
            {LABELS[s]}
          </li>
        ))}
      </ol>
    </div>
  )
}
