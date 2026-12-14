import SmartLink from '@/components/SmartLink'
import NotionPage from '@/components/NotionPage'
import { siteConfig } from '@/lib/config'
import CONFIG, { desk } from '../config'
import { CollectionGrid, Framed, Heading } from './Collections'
import { Reveal } from '../../evergreen/components/Motion'
import { Rows, Summary, Terms, Cover } from './Posts'

function Masthead() {
  const title = siteConfig('EVERGREEN_ENGLISH_TITLE', null, CONFIG)
  const split = title.lastIndexOf(' ')
  return (
    <header className='cab-hero'>
      <picture>
        <source media='(max-aspect-ratio: 4/5)' srcSet={desk.narrow} />
        <img src={desk.wide} alt='' fetchpriority='high' />
      </picture>
      <div className='cab-logotype'>
        <div className='cab-crest'>
          <img src={desk.morpho} alt='' />
        </div>
        <p lang='en'>A Private Archive</p>
        <h1>
          <span lang='en'>
            {split > 0 ? (
              <>
                {title.slice(0, split)} <span>{title.slice(split + 1)}</span>
              </>
            ) : (
              title
            )}
          </span>
          <span lang='zh'>{siteConfig('TITLE')}</span>
        </h1>
        {siteConfig('DESCRIPTION') && <p>{siteConfig('DESCRIPTION')}</p>}
      </div>
      <a href='#proprietor' className='cab-scroll'>
        向下翻阅<span aria-hidden='true'>↓</span>
      </a>
    </header>
  )
}

function Introduction({ links, description, categories }) {
  const link =
    links.find(
      l =>
        l.show !== false &&
        (/关于|简介/.test(l.name || l.title) || l.href === '/about')
    ) || links.find(l => l.show !== false && /作品集/.test(l.name))
  return (
    <section id='proprietor' className='cab-intro'>
      <div className='cab-inner'>
        <Reveal className='cab-copy'>
          <span className='cab-index'>I　 /　关于这间办公室</span>
          <h2 lang='en'>
            From the
            <br />
            <em>Proprietor</em>
          </h2>
          {description && <p>{description}</p>}
          {!!categories?.length && (
            <p className='cab-inventory'>
              <SmartLink href='/category'>
                {categories.length} 个馆藏栏目
              </SmartLink>
              　·　<SmartLink href='/archive'>按年月查阅手记</SmartLink>
            </p>
          )}
          <span className='cab-sign' lang='en'>
            Evergreen
          </span>
          <SmartLink
            className='cab-link'
            href={link?.href || '/category'}
            target={link?.target}
          >
            {link?.name || link?.title || '馆藏目录'}　⟶
          </SmartLink>
        </Reveal>
        <Reveal className='cab-album' aria-hidden='true'>
          <img className='cab-print' src={desk.study} alt='' loading='lazy' />
          <img className='cab-detail' src={desk.detail} alt='' loading='lazy' />
          <Framed src={desk.portrait} frame='oval' />
          <img className='cab-flower' src={desk.flower} alt='' loading='lazy' />
          <span lang='en'>
            Fig. I　 <i>Rosa alba</i>
          </span>
        </Reveal>
      </div>
    </section>
  )
}

function Notice({ notice }) {
  if (
    !notice ||
    notice.password ||
    (notice.status && notice.status !== 'Published')
  )
    return null
  const blocks = Object.values(notice.blockMap?.block || {}).map(
    b => b?.value || b
  )
  const visible = blocks.some(
    b =>
      b &&
      b.alive !== false &&
      b.type !== 'page' &&
      (b.type !== 'text' ||
        b.properties?.title?.some(t => String(t[0] || '').trim()))
  )
  if (!visible) return null
  return (
    <section className='cab-mail' aria-label='馆内公告'>
      <Reveal className='cab-letter'>
        <img src={desk.seal} alt='' loading='lazy' />
        <Heading level='h2' title='馆内公告' english='Notice' />
        <NotionPage post={notice} />
      </Reveal>
    </section>
  )
}

function Journal({ posts }) {
  const [featured, ...remaining] = posts || []
  return (
    <section className='cab-journal'>
      <div className='cab-inner'>
        <Heading level='h2' title='近期手记' english='Recent Entries'>
          <img
            className='cab-watch'
            src={desk.watch}
            width='420'
            height='420'
            alt=''
            loading='lazy'
          />
        </Heading>
        {featured ? (
          <Reveal as='article' className='cab-lead'>
            <SmartLink
              className='cab-feature-image'
              style={{ backgroundImage: 'url(' + desk.journal + ')' }}
              href={featured.href || '/' + featured.slug}
              aria-label={featured.title}
            >
              <Cover post={featured} fallback={desk.journal} />
            </SmartLink>
            <div>
              <div className='eg-terms'>
                <time>{featured.date?.start_date || featured.publishDay}</time>
                <Terms values={featured.category} type='category' />
                {featured.password && <span className='cab-lock'>加密</span>}
              </div>
              <h3>
                <SmartLink href={featured.href || '/' + featured.slug}>
                  {featured.title}
                </SmartLink>
              </h3>
              <Summary post={featured} />
            </div>
          </Reveal>
        ) : (
          <Rows posts={[]} />
        )}
        {!!remaining.length && <Rows posts={remaining} start={2} />}
        <SmartLink href='/archive' className='cab-link'>
          全部文章归档　⟶
        </SmartLink>
      </div>
    </section>
  )
}

export default function Editorial({
  categoryOptions,
  emptyCategories,
  latestPosts,
  posts,
  notice,
  customMenu,
  customNav,
  siteInfo
}) {
  return (
    <div className='cab-home'>
      <Masthead />
      <Introduction
        links={[...(customMenu || []), ...(customNav || [])]}
        categories={categoryOptions}
        description={siteInfo?.description || siteConfig('DESCRIPTION')}
      />
      <section id='collections' className='cab-gallery'>
        <div className='cab-inner'>
          <img
            src={desk.morpho}
            className='cab-specimen'
            loading='lazy'
            alt=''
          />
          <Heading title='馆藏目录' level='h2' english='The Collections' />
          <CollectionGrid
            categories={categoryOptions}
            emptyCategories={emptyCategories}
          />
        </div>
      </section>
      <Notice notice={notice} />
      <Journal posts={latestPosts?.length ? latestPosts : posts} />
    </div>
  )
}
