import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { appendOrder } from '../domain/orders'
import { useCartStore } from '../store/useCartStore'
import type { Order } from '../types'

function newOrderId() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `ord-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function CheckoutPage() {
  const navigate = useNavigate()
  const items = useCartStore((s) => s.items)
  const clear = useCartStore((s) => s.clear)
  const [address, setAddress] = useState('')

  const lines = useMemo(
    () => Object.values(items).filter((i) => i.quantity > 0),
    [items],
  )

  const total = useMemo(
    () =>
      lines.reduce((s, it) => s + it.quantity * it.dish.price, 0),
    [lines],
  )

  const canPay = lines.length > 0 && address.trim().length >= 8

  function handlePay() {
    if (!canPay) return
    const order: Order = {
      id: newOrderId(),
      createdAt: Date.now(),
      items: lines.map((it) => ({
        dishId: it.dish.id,
        dishName: it.dish.name,
        quantity: it.quantity,
        unitPrice: it.dish.price,
      })),
      total,
      address: address.trim(),
      status: 'Paid',
    }
    appendOrder(order)
    clear()
    navigate(`/payment-success?orderId=${encodeURIComponent(order.id)}`, {
      replace: true,
    })
  }

  if (lines.length === 0) {
    return (
      <main className="content">
        <h1 className="pageTitle">Оформление</h1>
        <p className="pageLead">Корзина пуста — загляните в меню.</p>
        <Link className="btnPrimary emptyStateCta" to="/">
          В меню
        </Link>
      </main>
    )
  }

  return (
    <main className="content checkoutPage">
      <h1 className="pageTitle">Оформление и оплата</h1>
      <p className="pageLead">
        Укажите адрес на карте (точка доставки) и подтвердите оплату.
      </p>

      <div className="checkoutGrid">
        <div className="checkoutMap glassCard checkoutPanel">
          <div className="checkoutMapInner" role="img" aria-label="Карта доставки">
            <div className="checkoutMapPin" />
            <span className="checkoutMapLabel">Выбор адреса</span>
          </div>
          <label className="checkoutLabel" htmlFor="addr">
            Адрес доставки
          </label>
          <textarea
            id="addr"
            className="checkoutInput"
            rows={3}
            placeholder="Город, улица, дом, подъезд, домофон"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="checkoutSummary glassCard checkoutPanel">
          <h2 className="checkoutH2">Состав заказа</h2>
          <ul className="checkoutLines">
            {lines.map((it) => (
              <li key={it.dish.id} className="checkoutLine">
                <span>
                  {it.dish.name} × {it.quantity}
                </span>
                <span className="tabularMetrics">
                  {new Intl.NumberFormat('ru-RU', {
                    style: 'currency',
                    currency: 'RUB',
                    maximumFractionDigits: 0,
                  }).format(it.quantity * it.dish.price)}
                </span>
              </li>
            ))}
          </ul>
          <div className="checkoutTotal">
            <span>Итого</span>
            <span className="tabularMetrics">
              {new Intl.NumberFormat('ru-RU', {
                style: 'currency',
                currency: 'RUB',
                maximumFractionDigits: 0,
              }).format(total)}
            </span>
          </div>
          <button
            className="btnPrimary"
            type="button"
            disabled={!canPay}
            onClick={handlePay}
          >
            Оплатить
          </button>
        </div>
      </div>
    </main>
  )
}
