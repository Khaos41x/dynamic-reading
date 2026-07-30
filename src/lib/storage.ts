/**
 * Local-first persistence layer.
 *
 * Every read/write is funnelled through this module so that swapping the
 * storage driver (localStorage today, a remote API later) requires no changes
 * in feature code.
 */

const NAMESPACE = "dynamic-reading"

function key(name: string) {
  return `${NAMESPACE}:${name}`
}

export function readStorage<T>(name: string, fallback: T): T {
  if (typeof window === "undefined") return fallback

  try {
    const raw = window.localStorage.getItem(key(name))
    if (!raw) return fallback
    return { ...fallback, ...(JSON.parse(raw) as object) } as T
  } catch {
    return fallback
  }
}

export function readStorageRaw<T>(name: string, fallback: T): T {
  if (typeof window === "undefined") return fallback

  try {
    const raw = window.localStorage.getItem(key(name))
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(name: string, value: unknown) {
  if (typeof window === "undefined") return

  try {
    window.localStorage.setItem(key(name), JSON.stringify(value))
  } catch {
    /* Storage full or unavailable — fail silently, state stays in memory. */
  }
}
