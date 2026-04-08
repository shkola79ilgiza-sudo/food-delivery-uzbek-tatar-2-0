/**
 * Единый адаптер доступа к localStorage + нотификация для синхронизации вкладок.
 * Кросс-вкладка: нативное событие `storage` + кастомное `fdos-storage` в текущей вкладке.
 */

export const STORAGE_KEYS = Object.freeze({
  DISHES: 'fdos.dishes',
  ORDERS: 'fdos.orders',
  CART: 'fdos.cart',
  CLIENT_GOAL: 'fdos.client_goal',
  STORAGE_SEEDED: 'fdos.seeded_v1',
})

/**
 * @template T
 * @param {string} key
 * @param {T} fallback
 * @returns {T}
 */
export function storageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

/**
 * @param {string} key
 * @param {unknown} value
 */
export function storageSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
  try {
    window.dispatchEvent(
      new CustomEvent('fdos-storage', { detail: { key, source: 'local' } }),
    )
  } catch {
    /* ignore */
  }
}

/**
 * @param {string} key
 */
export function storageRemove(key) {
  localStorage.removeItem(key)
  try {
    window.dispatchEvent(
      new CustomEvent('fdos-storage', { detail: { key, source: 'local' } }),
    )
  } catch {
    /* ignore */
  }
}
