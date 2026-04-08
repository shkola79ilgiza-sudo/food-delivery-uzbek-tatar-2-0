import { useCallback, useSyncExternalStore } from 'react'
import { storageGet, STORAGE_KEYS } from '../adapter.js'

export function useStorageKey<T>(key: string, fallback: T): T {
  const subscribe = useCallback((onStoreChange: () => void) => {
    const handler = () => onStoreChange()
    window.addEventListener('fdos-storage', handler)
    window.addEventListener('storage', handler)
    return () => {
      window.removeEventListener('fdos-storage', handler)
      window.removeEventListener('storage', handler)
    }
  }, [])

  const getSnapshot = useCallback(() => storageGet(key, fallback) as T, [key, fallback])

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

export { STORAGE_KEYS }
