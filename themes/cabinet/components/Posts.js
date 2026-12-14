import { Reveal } from '../../evergreen/components/Motion'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'

export function Terms({ values, type }) {
  const terms = Array.isArray(values) ? values : values ? [values] : []
  return terms.map(name => (
    <SmartLink key={name} href={'/' + type + '/' + encodeURIComponent(name)}>
      {name}
    </SmartLink>
  ))
}

export function Summary({ post }) {
  const summary = typeof post?.summary === 'string' && post.summary.trim()
  return summary ? <p className='eg-summary'>{summary}</p> : null
}

export function Cover({ post, fallback }) {
  const [failed, setFailed] = useState(null)
  const url = post.pageCoverThumbnail || post.pageCover
  // Legacy random-image URLs can also be nested inside a Notion proxy URL.
  const placeholder = /source\.unsplash\.com/i.test(url)
  const src = (!placeholder && url !== failed && url) || fallback
  return src ? (
    <img src={src} alt='' loading='lazy' onError={() => setFailed(url)} />
  ) : null
}
export function Rows({ posts = [], start = 1 }) {
  if (!posts?.length) return <p className='eg-empty'>暂无文献</p>
  return (
    <Reveal as='ol' stagger className='eg-rows'>
      {posts.map((post, i) => (
        <li key={post.id || post.href}>
          <div className='cab-num'>
            <i aria-hidden='true'>Nº {String(i + start).padStart(2, '0')}</i>
            <time>{post.date?.start_date || post.publishDay}</time>
          </div>
          <div className='eg-entry'>
            <SmartLink
              className='eg-post-title'
              href={post.href || '/' + post.slug}
            >
              {post.title}
            </SmartLink>
            {post.password && <small className='cab-lock'>加密</small>}
            <Summary post={post} />
          </div>
          <div className='eg-terms'>
            <Cover post={post} />
            <Terms values={post.category} type='category' />
          </div>
        </li>
      ))}
    </Reveal>
  )
}

export function PostList({ posts = [], postCount, page = 1, NOTION_CONFIG }) {
  const router = useRouter()
  const size = Math.max(
    1,
    Number(siteConfig('POSTS_PER_PAGE', 12, NOTION_CONFIG)) || 12
  )
  const clientList =
    siteConfig('POST_LIST_STYLE', 'page', NOTION_CONFIG) === 'scroll' ||
    router.pathname === '/search'
  const [limit, setLimit] = useState(size)
  const more = useRef(null)
  useEffect(() => {
    const button = more.current
    if (!button || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setLimit(n => n + size)
    })
    observer.observe(button)
    return () => observer.disconnect()
  }, [limit, size, posts])
  const current = Number(page)
  const total = Math.ceil(postCount / size)
  const prefix = router.asPath
    .split(/[?#]/)[0]
    .replace(/\.html$/, '')
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')
  const pageHref = n => (n === 1 ? prefix || '/' : prefix + '/page/' + n)
  return (
    <div id='posts-wrapper'>
      <Rows
        start={clientList ? 1 : (current - 1) * size + 1}
        posts={clientList ? posts.slice(0, limit) : posts}
      />
      {clientList && limit < posts.length && (
        <button
          className='eg-button'
          ref={more}
          onClick={() => setLimit(n => n + size)}
        >
          继续查阅
        </button>
      )}
      {!clientList && total > 1 && (
        <nav className='eg-pager' aria-label='分页'>
          {current > 1 && (
            <SmartLink href={pageHref(current - 1)}>← 上一页</SmartLink>
          )}
          <span>
            {current} / {total}
          </span>
          {current < total && (
            <SmartLink href={pageHref(current + 1)}>下一页 →</SmartLink>
          )}
        </nav>
      )}
    </div>
  )
}
