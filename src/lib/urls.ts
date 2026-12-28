const HTTP_PROTOCOLS = new Set(['http:', 'https:'])
const LINK_PROTOCOLS = new Set(['http:', 'https:', 'mailto:'])
const AVATAR_DATA = /^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);/i

export function isSafeLinkUrl(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return false
  try {
    const url = new URL(trimmed)
    return LINK_PROTOCOLS.has(url.protocol)
  } catch {
    return false
  }
}

export function isSafeAvatarUrl(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return true
  if (AVATAR_DATA.test(trimmed)) return true
  try {
    const url = new URL(trimmed)
    return HTTP_PROTOCOLS.has(url.protocol)
  } catch {
    return false
  }
}

export function sanitizeLinkUrl(value: string): string | null {
  const trimmed = value.trim()
  return isSafeLinkUrl(trimmed) ? trimmed : null
}

export function sanitizeAvatarUrl(value: string): string {
  const trimmed = value.trim()
  return isSafeAvatarUrl(trimmed) ? trimmed : ''
}

export function isExternalHttpUrl(value: string): boolean {
  try {
    return HTTP_PROTOCOLS.has(new URL(value).protocol)
  } catch {
    return false
  }
}
