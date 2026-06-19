const cache = new Map()

const DEFAULT_TTL = 5 * 60 * 1000

export const getCache = (key, ttl = DEFAULT_TTL) => {
  const item = cache.get(key)
  if (!item) return null
  
  if (ttl > 0 && Date.now() - item.timestamp > ttl) {
    cache.delete(key)
    return null
  }
  
  return item.data
}

export const setCache = (key, data, ttl = DEFAULT_TTL) => {
  cache.set(key, {
    data,
    timestamp: Date.now(),
    ttl
  })
}

export const clearCache = (key) => {
  cache.delete(key)
}

export const clearAllCache = () => {
  cache.clear()
}

export const hasCache = (key) => {
  return cache.has(key)
}

export const getCacheInfo = (key) => {
  return cache.get(key) || null
}

export const getCacheKeys = () => {
  return Array.from(cache.keys())
}

export const clearExpiredCache = () => {
  const now = Date.now()
  cache.forEach((item, key) => {
    if (item.ttl > 0 && now - item.timestamp > item.ttl) {
      cache.delete(key)
    }
  })
}

setInterval(clearExpiredCache, 60 * 1000)