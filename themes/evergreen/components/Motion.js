import { useEffect, useRef } from 'react'
import { useRouter } from 'next/router'

// Retain the natural HTML element so lists and headings keep their semantics.
export function Reveal({
  as: Element = 'div',
  stagger = false,
  children,
  ...props
}) {
  const ref = useRef(null)
  const visit = useRouter().asPath.split('#')[0]
  const seen = useRef(null)

  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      !window.matchMedia ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    if (seen.current?.visit !== visit) {
      seen.current = { visit, elements: new WeakSet() }
    }
    const { elements } = seen.current
    const observer = new IntersectionObserver((entries) => {
      let order = 0
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || elements.has(target)) continue
        observer.unobserve(target)
        elements.add(target)
        target.style.setProperty('--eg-order', stagger ? order++ : 0)
        target.dataset.egReveal = 'entered'
      }
    })
    const targets = stagger ? ref.current.children : [ref.current]
    for (const target of targets) {
      if (!elements.has(target)) {
        delete target.dataset.egReveal
        observer.observe(target)
      }
    }
    return () => observer.disconnect()
  }, [children, stagger, visit])

  return (
    <Element ref={ref} {...props}>
      {children}
    </Element>
  )
}

// The router controls navigation and scrolling. Only the main landmark fades.
export function PageTransition({ children }) {
  const { events } = useRouter()
  const ref = useRef(null)
  useEffect(() => {
    const main = ref.current
    let pending
    function start(url, { shallow }) {
      if (shallow) return
      pending = url
      main.dataset.egPage = 'leaving'
    }
    function finish(url) {
      if (pending !== url) return
      pending = null
      main.dataset.egPage = 'entered'
    }
    function cancel(error, url) {
      finish(url)
    }
    events.on('routeChangeStart', start)
    events.on('routeChangeComplete', finish)
    events.on('routeChangeError', cancel)
    return () => {
      events.off('routeChangeStart', start)
      events.off('routeChangeComplete', finish)
      events.off('routeChangeError', cancel)
    }
  }, [events])
  return (
    <main ref={ref} className="eg-main">
      {children}
    </main>
  )
}
