import { useRouter } from 'next/router'
import { useRef } from 'react'

export function SearchForm({ keyword, onSubmit }) {
  const router = useRouter()
  function search(event) {
    event.preventDefault()
    const term = event.currentTarget.elements.s.value.trim()
    if (!term) return
    onSubmit?.()
    router.push({
      pathname: '/search/[keyword]',
      query: {
        keyword: term,
        ...(router.query.theme && { theme: router.query.theme })
      }
    })
  }
  return (
    <form role="search" action="/search" className="eg-form" onSubmit={search}>
      <input
        key={keyword}
        type="search"
        name="s"
        aria-label="检索关键词"
        placeholder="输入关键词"
        defaultValue={keyword}
        required
      />
      <button>检索</button>
    </form>
  )
}

export function SearchDialog() {
  const ref = useRef(null)
  function open(event) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !ref.current?.showModal
    )
      return
    event.preventDefault()
    ref.current.showModal()
    ref.current.querySelector('input').focus()
  }
  return (
    <>
      <a href="/search" aria-haspopup="dialog" onClick={open}>
        检索 ⌕
      </a>
      <dialog
        ref={ref}
        className="eg-dialog"
        aria-labelledby="eg-search-title"
        onClick={(event) => {
          if (event.target === ref.current) ref.current.close()
        }}
      >
        <div className="eg-search-panel">
          <header>
            <h2 id="eg-search-title">检索馆藏</h2>
            <button
              type="button"
              aria-label="关闭检索"
              onClick={() => ref.current.close()}
            >
              关闭
            </button>
          </header>
          <SearchForm onSubmit={() => ref.current.close()} />
        </div>
      </dialog>
    </>
  )
}
