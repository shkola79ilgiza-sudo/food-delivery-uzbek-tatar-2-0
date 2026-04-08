import { storageGet, storageSet, STORAGE_KEYS } from '../adapter.js'
import type { Order, OrderStatus } from '../types'

const STATUS_FLOW: OrderStatus[] = [
  'Pending',
  'Paid',
  'Preparing',
  'Ready',
  'Delivered',
]

export function loadOrders(): Order[] {
  return storageGet(STORAGE_KEYS.ORDERS, [])
}

export function saveOrders(orders: Order[]) {
  storageSet(STORAGE_KEYS.ORDERS, orders)
}

export function appendOrder(order: Order) {
  const next = [order, ...loadOrders()]
  saveOrders(next)
  return next
}

export function updateOrderStatus(orderId: string, status: OrderStatus) {
  const orders = loadOrders().map((o) =>
    o.id === orderId ? { ...o, status } : o,
  )
  saveOrders(orders)
  return orders
}

export function advanceOrderStatus(orderId: string) {
  const orders = loadOrders()
  const idxO = orders.findIndex((o) => o.id === orderId)
  if (idxO === -1) return orders
  const current = orders[idxO]!.status
  const idx = STATUS_FLOW.indexOf(current)
  if (idx === -1 || idx >= STATUS_FLOW.length - 1) return orders
  const nextStatus = STATUS_FLOW[idx + 1]!
  orders[idxO] = { ...orders[idxO]!, status: nextStatus }
  saveOrders(orders)
  return orders
}

export function revenueDelivered(orders: Order[]) {
  return orders
    .filter((o) => o.status === 'Delivered')
    .reduce((s, o) => s + o.total, 0)
}

export function statusIndex(status: OrderStatus) {
  return STATUS_FLOW.indexOf(status)
}
