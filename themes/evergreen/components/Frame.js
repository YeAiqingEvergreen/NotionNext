import { SearchDialog } from './Search'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import AnalyticsBusuanzi from '@/components/AnalyticsBusuanzi'
import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import DarkModeButton from '@/components/DarkModeButton'
import dynamic from 'next/dynamic'
import { useRef, useState } from 'react'
import { useRouter } from 'next/router'
import CONFIG from '../config'

const Algolia = dynamic(() => import('@/components/AlgoliaSearchModal'), {
  ssr: false
})

function Menu({ links }) {
  return links
    .filter((item) => item?.show)
    .map((item) =>
      item.subMenus?.length ? (
        <details key={item.id || item.name}>
          <summary>{item.name}</summary>
          <div className="eg-submenu">
            {item.subMenus
              .filter((child) => child.show !== false)
              .map((child) => (
                <SmartLink
                  key={child.id || child.href}
                  href={child.href}
                  target={child.target || item.target}
                >
                  {child.title || child.name}
                </SmartLink>
              ))}
          </div>
        </details>
      ) : (
        <SmartLink
          key={item.id || item.href}
          href={item.href}
          target={item.target}
        >
          {item.name}
        </SmartLink>
      )
    )
}

function Navigation({ links }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="eg-navigation">
      <button
        className="eg-toggle"
        aria-controls="eg-nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        目录 ☰
      </button>
      <nav id="eg-nav" className={open ? 'eg-open' : ''} aria-label="主导航">
        <Menu links={links} />
      </nav>
    </div>
  )
}

export function Header(props) {
  const modal = useRef(null)
  const router = useRouter()
  const standard = [
    ['ARCHIVE', '归档', '/archive'],
    ['CATEGORY', '馆藏', '/category'],
    ['TAG', '标签', '/tag']
  ].map(([key, name, href]) => ({
    name,
    href,
    show: siteConfig('EVERGREEN_MENU_' + key, true, CONFIG)
  }))
  const links = siteConfig('CUSTOM_MENU')
    ? props.customMenu || []
    : standard.concat(props.customNav || [])
  const algolia =
    siteConfig('ALGOLIA_APP_ID') &&
    siteConfig('ALGOLIA_SEARCH_ONLY_APP_KEY') &&
    siteConfig('ALGOLIA_INDEX')
  return (
    <header className="eg-bar">
      <div className="eg-bar-inner">
        <SmartLink className="eg-brand" href="/">
          <b aria-hidden="true">E</b>
          {siteConfig('TITLE')}
        </SmartLink>
        <Navigation key={router.asPath} links={links} />
        {algolia ? (
          <>
            <button onClick={() => modal.current?.openSearch()}>检索 ⌕</button>
            <Algolia {...props} cRef={modal} />
          </>
        ) : (
          <SearchDialog />
        )}
      </div>
    </header>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  const since = siteConfig('SINCE')
  return (
    <footer className="eg-footer eg-bleed">
      <div className="eg-colophon">
        <img src="/evergreen/seal.svg" alt="" width="94" height="78" />
        <div>
          <SmartLink href="/" lang="en">
            {siteConfig('EVERGREEN_ENGLISH_TITLE', null, CONFIG)}
          </SmartLink>
          <p>{siteConfig('TITLE')}</p>
        </div>
        <img
          src="/evergreen/bough.svg"
          alt=""
          width="220"
          height="244"
          loading="lazy"
        />
      </div>
      <div className="eg-footer-links">
        <div>
          © {Number(since) < year && since ? since + '–' : ''}
          {year} {siteConfig('AUTHOR')}
        </div>
        <a href="https://github.com/notionnext-org/NotionNext">
          NotionNext {siteConfig('VERSION')}
        </a>
        {siteConfig('BEI_AN') && (
          <a href={siteConfig('BEI_AN_LINK')}>{siteConfig('BEI_AN')}</a>
        )}
        <BeiAnGongAn />
        {siteConfig('ANALYTICS_BUSUANZI_ENABLE') && <AnalyticsBusuanzi />}
        <DarkModeButton />
      </div>
    </footer>
  )
}
