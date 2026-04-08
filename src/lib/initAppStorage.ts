import { STORAGE_KEYS, storageGet, storageSet } from '../adapter.js'
import { SEED_DISHES } from '../data/seedDishes'
import type { Order } from '../types'

export function initAppStorage() {
  const seeded = storageGet(STORAGE_KEYS.STORAGE_SEEDED, false)
  const dishesRaw: unknown = storageGet(STORAGE_KEYS.DISHES, null)
  const dishesOk = Array.isArray(dishesRaw) ? dishesRaw : null

  if (!seeded || !dishesOk || dishesOk.length === 0) {
    storageSet(STORAGE_KEYS.DISHES, SEED_DISHES)
    storageSet(STORAGE_KEYS.STORAGE_SEEDED, true)
  }

  if (storageGet(STORAGE_KEYS.ORDERS, null) == null) {
    storageSet(STORAGE_KEYS.ORDERS, [] as Order[])
  }

  if (storageGet(STORAGE_KEYS.CART, null) == null) {
    storageSet(STORAGE_KEYS.CART, {})
  }

  if (storageGet(STORAGE_KEYS.CLIENT_GOAL, null) == null) {
    storageSet(STORAGE_KEYS.CLIENT_GOAL, 'none')
  }
}
