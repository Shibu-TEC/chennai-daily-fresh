import { createContext, useContext, useState, useEffect } from 'react'

type Lang = 'en' | 'ta'

interface LangContextType {
  lang: Lang
  toggleLang: () => void
  t: (en: string, ta?: string) => string
}

const LangContext = createContext<LangContextType | null>(null)

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try { return (localStorage.getItem('chennai_daily_fresh_lang') as Lang) || 'en' } catch { return 'en' }
  })

  useEffect(() => { localStorage.setItem('chennai_daily_fresh_lang', lang) }, [lang])

  const toggleLang = () => setLang(l => l === 'en' ? 'ta' : 'en')

  // Returns Tamil if available and lang=ta, else English
  const t = (en: string, ta?: string) => lang === 'ta' && ta ? ta : en

  return (
    <LangContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
