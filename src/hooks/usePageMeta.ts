import { useEffect } from 'react'

// Per-page <title>, meta description, canonical URL and robots tag.
// Google indexes each page on its own, so every public page needs its own title.
// Pass title = null while the page's data is still loading.

const SITE_URL = 'https://chennaidailyfresh.in'
const SITE_NAME = 'Chennai Daily Fresh'
const DEFAULT_TITLE = 'Chennai Daily Fresh | Fresh Vegetables & Fruits Delivered in 15 Mins'
const DEFAULT_DESC = 'Farm-fresh vegetables, leafy greens, seasonal fruits, and cut packs delivered across Chennai in 15 minutes.'

// Read by useSEO so its late settings fetch does not overwrite a page's own title.
let pageMetaActive = false
export function isPageMetaActive() {
  return pageMetaActive
}

export function cleanText(html: string, max = 160): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    document.head.appendChild(el)
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
}

function setCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = href
}

export function usePageMeta(
  title: string | null,
  description: string | undefined,
  path: string,
  noindex = false,
) {
  useEffect(() => {
    if (title === null) return
    pageMetaActive = true
    const desc = (description || DEFAULT_DESC).slice(0, 160)
    const url = SITE_URL + path

    document.title = title
    upsertMeta('meta[name="description"]', { name: 'description', content: desc })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: desc })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url })
    setCanonical(url)
    if (noindex) {
      upsertMeta('meta[name="robots"]', { name: 'robots', content: 'noindex,nofollow' })
    } else {
      document.head.querySelector('meta[name="robots"]')?.remove()
    }

    return () => {
      pageMetaActive = false
      document.title = DEFAULT_TITLE
      upsertMeta('meta[name="description"]', { name: 'description', content: DEFAULT_DESC })
      setCanonical(SITE_URL + '/')
      document.head.querySelector('meta[name="robots"]')?.remove()
    }
  }, [title, description, path, noindex])
}

export { SITE_NAME }
