export function resolveSafeMediaUrl(input?: string | { src?: string }): string {
  if (!input) return ''
  const rawSrc = (typeof input === 'string' ? input : input.src || '').trim()
  if (!rawSrc) return ''

  // Reject protocol-relative URLs (//host/...) and non-HTTP(S) URI schemes (javascript:, data:, etc.)
  if (rawSrc.startsWith('//')) return ''
  if (/^[a-z][a-z\d+\-.]*:/i.test(rawSrc) && !/^https?:\/\//i.test(rawSrc)) {
    return ''
  }

  if (/^https?:\/\//i.test(rawSrc)) {
    return rawSrc
  }

  return rawSrc.startsWith('/') ? rawSrc : `/${rawSrc}`
}
