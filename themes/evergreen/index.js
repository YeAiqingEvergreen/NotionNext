import SmartLink from '@/components/SmartLink'
import NotionPage from '@/components/NotionPage'
import { AdSlot } from '@/components/GoogleAdsense'
import { siteConfig } from '@/lib/config'
import { useRouter } from 'next/router'
import CONFIG, { plateFor } from './config'
import { Header, Footer } from './components/Frame'
import { CollectionGrid, Heading, Plate } from './components/Collections'
import { PostList, Rows } from './components/Posts'
import Article from './components/Article'
import styles from './theme.module.css'

export { CONFIG as THEME_CONFIG, Article as LayoutSlug }

export function LayoutBase({ children, slotTop, ...props }) {
  return (
    <div id="theme-evergreen" className={styles.archive}>
      <Header {...props} />
      <main className="eg-main">
        {slotTop}
        {children}
        <AdSlot type="native" />
      </main>
      <Footer />
    </div>
  )
}

export function LayoutIndex({ categoryOptions, latestPosts, posts, notice }) {
  return (
    <>
      <header className="eg-hero">
        <img
          className="eg-seal"
          src="/evergreen/seal.svg"
          alt=""
          width="94"
          height="78"
        />
        <span className="eg-kicker">A PRIVATE ARCHIVE</span>
        <h1>{siteConfig('TITLE')}</h1>
        <i lang="en">{siteConfig('EVERGREEN_ENGLISH_TITLE', null, CONFIG)}</i>
        {siteConfig('DESCRIPTION') && <p>{siteConfig('DESCRIPTION')}</p>}
      </header>
      <section>
        <Heading level="h2" title="馆藏目录" english="Index of Collections" />
        <CollectionGrid categories={categoryOptions} />
      </section>
      <section>
        <Heading level="h2" title="近期手记" english="Recent Accessions">
          <SmartLink href="/archive">全部文章 ⟶</SmartLink>
        </Heading>
        <Rows posts={latestPosts ?? posts} />
      </section>
      {notice?.blockMap && (
        <details className="eg-toc">
          <summary>馆内公告</summary>
          <NotionPage post={notice} />
        </details>
      )}
    </>
  )
}

export function LayoutPostList(props) {
  const { category, tag, postCount } = props
  return (
    <>
      <header className="eg-title">
        {category && <Plate name={category} />}
        <span className="eg-kicker">
          {category ? plateFor(category)[0] || 'Collection' : 'Archive Index'}
        </span>
        <h1>{category || tag || '文章目录'}</h1>
        {postCount != null && <p>{postCount} 篇文献</p>}
      </header>
      <PostList key={category || tag} {...props} />
    </>
  )
}

export function LayoutArchive({ archivePosts = {} }) {
  return (
    <>
      <Heading title="文章归档" english="Chronological Register" />
      {Object.entries(archivePosts).map(([month, posts]) => (
        <section key={month} id={month} className="eg-month">
          <h2>{month}</h2>
          <Rows posts={posts} />
        </section>
      ))}
    </>
  )
}

export function LayoutSearch(props) {
  const router = useRouter()
  function search(event) {
    event.preventDefault()
    const keyword = event.currentTarget.elements.keyword.value.trim()
    if (keyword)
      router.push({
        pathname: '/search/[keyword]',
        query: {
          keyword,
          ...(router.query.theme && { theme: router.query.theme })
        }
      })
  }
  return (
    <>
      <Heading title="检索馆藏" english="Catalogue Search" />
      <form role="search" className="eg-form" onSubmit={search}>
        <input
          key={props.keyword}
          type="search"
          name="keyword"
          aria-label="检索关键词"
          placeholder="输入关键词"
          defaultValue={props.keyword}
          required
        />
        <button>检索</button>
      </form>
      {props.keyword && (
        <>
          <p>
            「{props.keyword}」 · {props.postCount} 篇文献
          </p>
          <PostList key={props.keyword} {...props} />
        </>
      )}
    </>
  )
}

export function LayoutCategoryIndex({ categoryOptions }) {
  return (
    <>
      <Heading title="馆藏目录" english="Index of Collections" />
      <CollectionGrid categories={categoryOptions} />
    </>
  )
}

export function LayoutTagIndex({ tagOptions }) {
  return (
    <>
      <Heading title="标签索引" english="Subject Index" />
      <div className="eg-tags">
        {tagOptions?.map((tag) => (
          <SmartLink
            key={tag.name}
            href={'/tag/' + encodeURIComponent(tag.name)}
          >
            {tag.name} <small>{tag.count}</small>
          </SmartLink>
        ))}
      </div>
    </>
  )
}

export function Layout404() {
  return (
    <div className="eg-title">
      <span className="eg-kicker">FOLIO 404</span>
      <h1>遗失的文献</h1>
      <SmartLink className="eg-button" href="/">
        返回首页 ⟶
      </SmartLink>
    </div>
  )
}
export {
  LayoutDashboard,
  LayoutSignIn,
  LayoutSignUp
} from './components/Account'
