// NEW badge expires automatically after 24 hours.
export const NEW_TTL_MS = 24 * 60 * 60 * 1000

export function isNew(item) {
  if (!item || !item.createdAt) return false
  return Date.now() - new Date(item.createdAt).getTime() < NEW_TTL_MS
}
