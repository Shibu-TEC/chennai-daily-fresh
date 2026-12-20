import { useEffect } from 'react'
import { isPageMetaActive } from './usePageMeta'

/**
 * useSEO — sets <title>, meta description, OG tags from the stored SEO settings.
 * Called once on app mount from App.tsx.
 */
export function useSEO(overrides?: { title?: string; description?: string }) {
  useEffect(() => {
    fetch('/api/settings/seo-public')
      .then(r => r.json())
      .then(seo => {
        const title = overrides?.title || seo.meta_title || 'Chennai Daily Fresh | Fresh Vegetables & Fruits'
        const description = overrides?.description || seo.meta_description || 'Farm-fresh vegetables, leafy greens & seasonal fruits delivered in 15 minutes across Chennai.'

        // Pages set their own title/description (usePageMeta); only fill in the defaults
        if (!isPageMetaActive()) {
          document.title = title
          setMeta('description', description)
          setOG('og:title', seo.og_title || title)
          setOG('og:description', seo.og_description || description)
          setOG('og:type', 'website')
        }
        setMeta('keywords', seo.meta_keywords || '')

        // Google Analytics
        if (seo.google_analytics_id && !document.getElementById('ga-script')) {
          const s = document.createElement('script')
          s.id = 'ga-script'
          s.async = true
          s.src = `https://www.googletagmanager.com/gtag/js?id=${seo.google_analytics_id}`
          document.head.appendChild(s)
          const s2 = document.createElement('script')
          s2.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${seo.google_analytics_id}');`
          document.head.appendChild(s2)
        }
      })
      .catch(() => {})
  }, [])
}

function setMeta(name: string, content: string) {
  let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement
  if (!el) { el = document.createElement('meta'); el.name = name; document.head.appendChild(el) }
  el.content = content
}

function setOG(property: string, content: string) {
  let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement
  if (!el) { el = document.createElement('meta'); el.setAttribute('property', property); document.head.appendChild(el) }
  el.content = content
}
