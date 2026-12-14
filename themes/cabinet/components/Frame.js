import { SearchDialog } from '../../evergreen/components/Search'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import AnalyticsBusuanzi from '@/components/AnalyticsBusuanzi'
import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import DarkModeButton from '@/components/DarkModeButton'
import dynamic from 'next/dynamic'
import { useRef, useState } from 'react'
import { useRouter } from 'next/router'
import CONFIG, { desk } from '../config'

const Algolia = dynamic(() => import('@/components/AlgoliaSearchModal'), {
  ssr: false
})

function Menu({ links }) {
  return links
    .filter(item => item?.show)
    .map(item =>
      item.subMenus?.length ? (
        <details key={item.id || item.name}>
          <summary>{item.name}</summary>
          <div className='eg-submenu'>
            {item.subMenus
              .filter(child => child.show !== false)
              .map(child => (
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
    <div
      className='eg-navigation'
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setOpen(false)
          event.currentTarget.querySelectorAll('details').forEach(el => {
            el.open = false
          })
          event.currentTarget.querySelector('button').focus()
        }
      }}
    >
      <button
        className='eg-toggle'
        aria-controls='eg-nav'
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? '收起 ×' : '目录 ☰'}
      </button>
      <nav id='eg-nav' className={open ? 'eg-open' : ''} aria-label='主导航'>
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
  const menu = siteConfig('CUSTOM_MENU')
    ? props.customMenu || []
    : standard.concat(props.customNav || [])
  const links = [...menu] // Preserve Notion menus and their nested links.
  for (const item of standard.slice(0, 2))
    if (item.show && !menu.some(m => m.href === item.href && m.show))
      links.splice(1, 0, item)
  const algolia =
    siteConfig('ALGOLIA_APP_ID') &&
    siteConfig('ALGOLIA_SEARCH_ONLY_APP_KEY') &&
    siteConfig('ALGOLIA_INDEX')
  return (
    <header className='eg-bar'>
      <div className='eg-bar-inner'>
        <SmartLink className='eg-brand' href='/'>
          <span lang='en'>Evergreen’s Office</span>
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
    <footer className='cab-foot'>
      <div className='cab-inner'>
        <img src={desk.flower} alt='' loading='lazy' />
        <div className='cab-farewell'>
          <SmartLink href='/' lang='en'>
            Evergreen’s Office
          </SmartLink>
          <p>Every archive is an attempt against oblivion.</p>
          <p>每一座档案馆，都是对遗忘的一次抵抗。</p>
        </div>
        <nav aria-label='更多链接'>
          <a href='https://utau.evergreen27.site'>架空音声标本馆　↗</a>
          <a href='/rss/feed.xml'>RSS</a>
          {[
            'Github',
            'Twitter',
            'Weibo',
            'Bilibili',
            'Instagram',
            'Youtube',
            'Xiaohongshu',
            'Telegram',
            'LinkedIn',
            'ORCID',
            'CSDN',
            'Juejin',
            'Zhishixingqiu',
            'Wehchat_public'
          ].map(name => {
            const url = siteConfig('CONTACT_' + name.toUpperCase())
            return (
              url && (
                <a href={url} key={name}>
                  {name === 'Wehchat_public' ? '微信公众号' : name}
                </a>
              )
            )
          })}
          <a href='#theme-cabinet'>返回顶部 ↑</a>
        </nav>
        <div className='eg-footer-links'>
          <div>
            © {Number(since) < year && since ? since + '–' : ''}
            {year} {siteConfig('AUTHOR')}
          </div>
          <a href='https://github.com/notionnext-org/NotionNext'>
            NotionNext {siteConfig('VERSION')}
          </a>
          {siteConfig('BEI_AN') && (
            <a href={siteConfig('BEI_AN_LINK')}>{siteConfig('BEI_AN')}</a>
          )}
          <BeiAnGongAn />
          {siteConfig('ANALYTICS_BUSUANZI_ENABLE') && <AnalyticsBusuanzi />}
          <DarkModeButton />
        </div>
      </div>
    </footer>
  )
}
