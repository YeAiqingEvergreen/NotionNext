import SmartLink from '@/components/SmartLink'
import NotionPage from '@/components/NotionPage'
import { AdSlot } from '@/components/GoogleAdsense'
import { siteConfig } from '@/lib/config'
import ArticleLock from '@/components/ArticleLock'
import { uuidToId } from 'notion-utils'
import dynamic from 'next/dynamic'

import { desk } from '../config'
import { Rows, Summary, Terms } from './Posts'

const Comment = dynamic(() => import('@/components/Comment'), { ssr: false })
const ShareBar = dynamic(() => import('@/components/ShareBar'), { ssr: false })
const WWAds = dynamic(() => import('@/components/WWAds'), { ssr: false })

export default function Article({
  post,
  lock,
  checkingGrant,
  validPassword,
  unlockError,
  prev,
  next,
  recommendPosts
}) {
  if (lock && checkingGrant)
    return (
      <p className='eg-empty' role='status'>
        正在确认阅读权限…
      </p>
    )
  if (lock)
    return (
      <div className='cab-restricted'>
        <img src={desk.seal} alt='' />
        <p className='eg-kicker'>PRIVATE CORRESPONDENCE</p>
        <ArticleLock
          post={post}
          validPassword={validPassword}
          unlockError={unlockError}
        />
      </div>
    )
  if (!post) return null
  const isPost = post.type === 'Post'
  return (
    <article className='eg-reader'>
      <header className='eg-title'>
        <img src={desk.morpho} alt='' className='cab-emblem' />
        <span className='eg-kicker'>
          {isPost ? 'ARCHIVE ENTRY' : 'EX LIBRIS'}
        </span>
        <h1>{post.title}</h1>
        <Summary post={post} />
        {isPost && (
          <div className='eg-terms'>
            <time>{post.publishDay}</time>
            <span>{siteConfig('AUTHOR')}</span>
            <Terms values={post.category} type='category' />
          </div>
        )}
      </header>
      {!!post.toc?.length && (
        <details className='eg-toc'>
          <summary>文章目录</summary>
          <nav>
            {post.toc.map(item => (
              <a
                key={item.id}
                href={'#' + uuidToId(item.id)}
                style={{ paddingInlineStart: (item.indentLevel || 0) + 'em' }}
              >
                {item.text}
              </a>
            ))}
          </nav>
        </details>
      )}
      <WWAds orientation='horizontal' className='w-full' />
      <div id='article-wrapper'>
        <NotionPage post={post} />
      </div>
      <div className='eg-terms'>
        <Terms values={post.tags} type='tag' />
      </div>
      <div aria-hidden='true' className='cab-end'>
        ❦
      </div>
      <ShareBar post={post} />
      <AdSlot type='in-article' />
      {isPost && (
        <nav className='eg-pager' aria-label='相邻文章'>
          {prev && (
            <SmartLink href={prev.href || '/' + prev.slug}>
              上一篇 · {prev.title}
            </SmartLink>
          )}
          {next && (
            <SmartLink href={next.href || '/' + next.slug}>
              下一篇 · {next.title}
            </SmartLink>
          )}
        </nav>
      )}
      {isPost && !!recommendPosts?.length && (
        <section>
          <h2>相关文献</h2>
          <Rows posts={recommendPosts} />
        </section>
      )}
      <Comment frontMatter={post} />
    </article>
  )
}
