import SmartLink from '@/components/SmartLink'
import { AdSlot } from '@/components/GoogleAdsense'
import { PageTransition } from '../evergreen/components/Motion'
import { SearchForm } from '../evergreen/components/Search'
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
import styles from '../evergreen/theme.module.css'
import editorial from './cabinet.module.css'

export { CONFIG as THEME_CONFIG, Article as LayoutSlug }

export function LayoutBase({ children, slotTop, ...props }) {
  return (
    <div
      id='theme-cabinet'
      className={styles.archive + ' ' + editorial.edition}
    >
      <a className='cab-skip' href='#cab-content'>
        跳至正文
      </a>
      <Header {...props} />
      <PageTransition>
        <span id='cab-content' tabIndex={-1} />
        {slotTop}
        {children}
        <AdSlot type='native' />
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
        <span className='eg-kicker'>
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
      <Heading title='文章归档' english='The Archives' />
      <nav className='cab-years' aria-label='年份'>
        {Object.keys(archivePosts)
          .filter((m, i, all) => !i || m.slice(0, 4) !== all[i - 1].slice(0, 4))
          .map(m => (
            <a key={m} href={'#' + m}>
              {m.slice(0, 4)}
            </a>
          ))}
      </nav>
      {Object.entries(archivePosts).map(([month, posts]) => (
        <section key={month} id={month} className='eg-month'>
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
      <Heading title='检索馆藏' english='Catalogue Search' />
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

export function LayoutCategoryIndex({ categoryOptions, emptyCategories }) {
  return (
    <>
      <Heading title='馆藏目录' english='Index of Collections' />
      <CollectionGrid
        categories={categoryOptions}
        emptyCategories={emptyCategories}
      />
    </>
  )
}

export function LayoutTagIndex({ tagOptions }) {
  return (
    <>
      <Heading title='标签索引' english='Subject Index' />
      <div className='eg-tags'>
        {tagOptions?.map(tag => (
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
    <div className='eg-title'>
      <span className='eg-kicker'>404　/　FILE NOT FOUND</span>
      <h1>这份档案似乎已经遗失了。</h1>
      <SmartLink className='eg-button' href='/'>
        返回首页 ⟶
      </SmartLink>
    </div>
  )
}
export {
  LayoutDashboard,
  LayoutSignIn,
  LayoutSignUp
} from '../evergreen/components/Account'
