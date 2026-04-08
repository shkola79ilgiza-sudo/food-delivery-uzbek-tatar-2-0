import { create } from 'zustand'
import { STORAGE_KEYS, storageGet, storageSet } from '../adapter.js'
import type { CartItem } from './cartTypes'
import type { IDish } from '../types'

export type { CartItem } from './cartTypes'

function loadCart(): Record<string, CartItem> {
  return storageGet(STORAGE_KEYS.CART, {})
}

function persistCart(items: Record<string, CartItem>) {
  storageSet(STORAGE_KEYS.CART, items)
}

type CartState = {
  items: Record<string, CartItem>
  hydrate: () => void
  add: (dish: IDish) => void
  decrement: (dishName: string) => void
  remove: (dishName: string) => void
  clear: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: loadCart(),

  hydrate: () => set({ items: loadCart() }),

  add: (dish) =>
    set((state) => {
      const key = dish.id
      const existing = state.items[key]
      const next: Record<string, CartItem> = {
        ...state.items,
        [key]: {
          dish,
          quantity: (existing?.quantity ?? 0) + 1,
        },
      }
      persistCart(next)
      return { items: next }
    }),

  decrement: (dishId) =>
    set((state) => {
      const existing = state.items[dishId]
      if (!existing) return state
      let next: Record<string, CartItem>
      if (existing.quantity <= 1) {
        next = { ...state.items }
        delete next[dishId]
      } else {
        next = {
          ...state.items,
          [dishId]: { ...existing, quantity: existing.quantity - 1 },
        }
      }
      persistCart(next)
      return { items: next }
    }),

  remove: (dishId) =>
    set((state) => {
      if (!state.items[dishId]) return state
      const next = { ...state.items }
      delete next[dishId]
      persistCart(next)
      return { items: next }
    }),

  clear: () => {
    persistCart({})
    set({ items: {} })
  },

  getTotalItems: () =>
    Object.values(get().items).reduce((sum, item) => sum + item.quantity, 0),

  getTotalPrice: () =>
    Object.values(get().items).reduce(
      (sum, item) => sum + item.quantity * item.dish.price,
      0,
    ),
}))

export function rehydrateCartFromStorage() {
  useCartStore.getState().hydrate()
}
