import { createHmac, timingSafeEqual } from 'node:crypto'
import { normalizePostId } from '@/lib/utils/publicPost'

export const grantName = (id) => 'nn_post_' + normalizePostId(id)

function lifetime() {
  const days = Number(process.env.POST_GRANT_DAYS)
  return 86400 * (Number.isInteger(days) && days >= 1 && days <= 365 ? days : 7)
}

function signature(post, source, locale, expires) {
  const secret =
    process.env.POST_GRANT_SECRET || process.env.POST_GRANT_BUILD_KEY
  if (!secret || Buffer.byteLength(secret) < 32) return null
  const message = JSON.stringify([
    'post-session-v2',
    normalizePostId(post.id),
    locale,
    normalizePostId(source.id),
    source.password,
    expires
  ])
  return createHmac('sha256', secret).update(message).digest('base64url')
}

export function issuePostGrant(post, source, locale, now = Date.now()) {
  const seconds = lifetime()
  const expires = Math.floor(now / 1000) + seconds
  const mac = signature(post, source, locale, expires)
  if (!mac) return null
  // Default cookie path scopes the grant to the API directory, including basePath.
  const secure = process.env.NODE_ENV === 'development' ? '' : '; Secure'
  return (
    grantName(post.id) +
    '=' +
    expires +
    '.' +
    mac +
    // The browser clears session cookies. The signed deadline still caps their lifetime.
    '; HttpOnly; SameSite=Lax' +
    secure
  )
}

export function verifyPostGrant(token, post, source, locale, now = Date.now()) {
  const parts =
    typeof token === 'string' && /^(\d{10})\.([A-Za-z0-9_-]{43})$/.exec(token)
  if (!parts) return false
  const expires = Number(parts[1])
  if (expires <= Math.floor(now / 1000)) return false
  const expected = signature(post, source, locale, expires)
  return Boolean(
    expected && timingSafeEqual(Buffer.from(expected), Buffer.from(parts[2]))
  )
}
