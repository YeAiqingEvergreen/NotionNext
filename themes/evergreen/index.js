import SmartLink from '@/components/SmartLink'
import { AdSlot } from '@/components/GoogleAdsense'
import { siteConfig } from '@/lib/config'
import { PageTransition } from './components/Motion'
import { SearchForm } from './components/Search'
import Editorial from './components/Editorial'
import CONFIG, { plateFor } from './config'
import { Header, Footer } from './components/Frame'
import {
  CollectionGrid,
  Heading,
  CollectionPhoto
} from './components/Collections'
import { PostList, Rows } from './components/Posts'
import Article from './components/Article'
import styles from './theme.module.css'
import editorial from './editorial.module.css'

export { CONFIG as THEME_CONFIG, Article as LayoutSlug }

export function LayoutBase({ children, slotTop, ...props }) {
  return (
    <div
      id="theme-evergreen"
      className={styles.archive + ' ' + editorial.edition}
    >
      <Header {...props} />
      <PageTransition>
        {slotTop}
        {children}
        <AdSlot type="native" />
      </PageTransition>
      <Footer />
    </div>
  )
}

export { Editorial as LayoutIndex }

export function LayoutPostList(props) {
  const { category, tag, postCount } = props
  return (
    <>
      <header
        className={category ? 'eg-title eg-category-masthead' : 'eg-title'}
      >
        {category && <CollectionPhoto name={category} />}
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
  return (
    <>
      <Heading title="检索馆藏" english="Catalogue Search" />
      <SearchForm keyword={props.keyword} />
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
