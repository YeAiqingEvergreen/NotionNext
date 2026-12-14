/** @jest-environment node */
import { issuePostGrant, verifyPostGrant } from '@/lib/server/postGrant'

const post = { id: 'a'.repeat(32), password: 'test-version' }
const locale = 'zh-CN'
const now = Date.UTC(2026, 0, 1)
const originalKey = process.env.POST_GRANT_SECRET
const originalDays = process.env.POST_GRANT_DAYS

beforeEach(() => {
  process.env.POST_GRANT_SECRET = 'test-only-signing-key'.repeat(2)
  delete process.env.POST_GRANT_DAYS
})
afterEach(() => {
  for (const [name, value] of [['POST_GRANT_SECRET', originalKey], ['POST_GRANT_DAYS', originalDays]]) {
    if (value === undefined) delete process.env[name]
    else process.env[name] = value
  }
})

it('remembers precisely one article until expiry and revokes on password change', () => {
  const cookie = issuePostGrant(post, post, locale, now)
  expect(cookie).toMatch(/; HttpOnly; SameSite=Lax; Secure$/)
  expect(cookie).not.toContain(post.password)
  const token = cookie.split(';')[0].split('=')[1]
  expect(verifyPostGrant(token, post, post, locale, now + 604799999)).toBe(true)
  expect(verifyPostGrant(token, post, post, locale, now + 604800000)).toBe(false)
  expect(verifyPostGrant(token, { id: 'b'.repeat(32) }, post, locale, now)).toBe(false)
  expect(verifyPostGrant(token, post, { ...post, password: 'updated' }, locale, now)).toBe(false)
  expect(verifyPostGrant(token, post, post, 'en-US', now)).toBe(false)
  expect(verifyPostGrant(null, post, post, locale, now)).toBe(false)
})
it('supports a server-configured lifetime', () => {
  process.env.POST_GRANT_DAYS = '3'
  const cookie = issuePostGrant(post, post, locale, now)
  expect(cookie).not.toMatch(/Expires=|Max-Age=/i)
  const token = cookie.split(';')[0].split('=')[1]
  expect(verifyPostGrant(token, post, post, locale, now + 259199999)).toBe(true)
  expect(verifyPostGrant(token, post, post, locale, now + 259200000)).toBe(false)
})
