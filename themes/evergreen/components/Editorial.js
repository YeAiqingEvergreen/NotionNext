import SmartLink from '@/components/SmartLink'
import NotionPage from '@/components/NotionPage'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'
import { CollectionGrid, Heading } from './Collections'
import { Reveal } from './Motion'
import { Rows, Summary, Terms } from './Posts'

export const editorialAsset = (file) => '/evergreen/editorial/' + file

function Masthead() {
  return (
    <header className="eg-hero eg-masthead eg-bleed">
      <picture className="eg-masthead-image">
        <source
          media="(max-width: 600px)"
          srcSet={editorialAsset('study-mobile.webp')}
        />
        <img src={editorialAsset('study.webp')} alt="" fetchpriority="high" />
      </picture>
      <div className="eg-masthead-copy">
        <img
          className="eg-seal"
          src="/evergreen/seal.svg"
          alt=""
          width="94"
          height="78"
        />
        <p className="eg-label" lang="en">
          A Private Archive
        </p>
        <h1>
          <span lang="en">
            {siteConfig('EVERGREEN_ENGLISH_TITLE', null, CONFIG)}
          </span>
          <span>{siteConfig('TITLE')}</span>
        </h1>
        <a href="#collections" className="eg-hero-link">
          浏览馆藏 <span aria-hidden="true">↓</span>
        </a>
      </div>
    </header>
  )
}

function Introduction() {
  const description = siteConfig('DESCRIPTION')
  return (
    <section className="eg-intro eg-bleed">
      <div className="eg-editorial-inner eg-intro-grid">
        <Reveal as="header" className="eg-intro-copy">
          <span className="eg-label">关于这间办公室</span>
          <h2 lang="en">
            An Office
            <br />
            for Reading
            <br />
            <em>&amp; Writing.</em>
          </h2>
          {description && <p>{description}</p>}
          <span className="eg-signature" lang="en" aria-hidden="true">
            Evergreen
          </span>
        </Reveal>
        <Reveal className="eg-collage" aria-hidden="true">
          <img
            src={editorialAsset('herbarium.webp')}
            alt=""
            width="400"
            height="400"
            loading="lazy"
          />
          <img
            src={editorialAsset('drawer.webp')}
            alt=""
            width="400"
            height="400"
            loading="lazy"
          />
          <img
            src={editorialAsset('pen-detail.webp')}
            alt=""
            width="400"
            height="400"
            loading="lazy"
          />
          <img src="/evergreen/bough.svg" alt="" width="220" height="244" />
        </Reveal>
      </div>
    </section>
  )
}

function Notice({ notice }) {
  if (
    !Object.keys(notice?.blockMap?.block || {}).length ||
    notice.password ||
    (notice.status && notice.status !== 'Published')
  )
    return null
  return (
    <section className="eg-notice" aria-label="馆内公告">
      <Heading level="h2" title="馆内公告" english="Notice" />
      <NotionPage post={notice} />
    </section>
  )
}

function Journal({ posts = [] }) {
  const [featured, ...remaining] = posts || []
  return (
    <section className="eg-journal eg-bleed">
      <div className="eg-editorial-inner">
        <Heading level="h2" title="近期手记" english="Recent Accessions">
          <SmartLink href="/archive">全部文章 ⟶</SmartLink>
        </Heading>
        {featured ? (
          <div className="eg-journal-grid">
            <Reveal as="article" className="eg-feature">
              <SmartLink
                className="eg-feature-image"
                href={featured.href || '/' + featured.slug}
                aria-label={featured.title}
              >
                <img
                  src={editorialAsset('folio.webp')}
                  alt=""
                  width="400"
                  height="400"
                  loading="lazy"
                />
              </SmartLink>
              <div className="eg-feature-copy">
                <div className="eg-terms">
                  <time>
                    {featured.date?.start_date || featured.publishDay}
                  </time>
                  <Terms values={featured.category} type="category" />
                </div>
                <h3>
                  <SmartLink href={featured.href || '/' + featured.slug}>
                    {featured.title}
                  </SmartLink>
                </h3>
                <Summary post={featured} />
              </div>
            </Reveal>
            {remaining.length > 0 && <Rows posts={remaining} />}
          </div>
        ) : (
          <Rows posts={posts} />
        )}
      </div>
    </section>
  )
}

export default function Editorial({
  categoryOptions,
  latestPosts,
  posts,
  notice
}) {
  return (
    <>
      <Masthead />
      <Introduction />
      <Notice notice={notice} />
      <section className="eg-collections eg-bleed" id="collections">
        <div className="eg-editorial-inner">
          <Heading level="h2" title="馆藏目录" english="Index of Collections" />
          <CollectionGrid categories={categoryOptions} />
        </div>
      </section>
      <Journal posts={latestPosts ?? posts} />
    </>
  )
}
