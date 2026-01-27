import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'ar' | 'ku'
type Translations = Record<string, any>

interface TranslationContextType {
  language: Language
  changeLanguage: (lang: Language) => void
  t: (key: string) => string
  isLoaded: boolean
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined)

let translations: Record<Language, Translations> = {
  en: {},
  ar: {},
  ku: {}
}

// Load translations immediately
async function loadTranslations() {
  try {
    console.log('Loading translations...')
    const [enModule, arModule, kuModule] = await Promise.all([
      import('@/i18n/en.json'),
      import('@/i18n/ar.json'),
      import('@/i18n/ku.json')
    ])

    translations.en = enModule.default
    translations.ar = arModule.default
    translations.ku = kuModule.default
    console.log('Translations loaded:', translations)
    return true
  } catch (error) {
    console.error('Failed to load translations:', error)
    return false
  }
}

interface TranslationProviderProps {
  children: ReactNode
}

export function TranslationProvider({ children }: TranslationProviderProps) {
  // Initialize language from localStorage or default to 'en'
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('pyrotame-language') as Language
      return savedLanguage && ['en', 'ar', 'ku'].includes(savedLanguage) ? savedLanguage : 'en'
    }
    return 'en'
  })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const initTranslations = async () => {
      const loaded = await loadTranslations()
      setIsLoaded(loaded)
    }

    initTranslations()
  }, [])

  // Apply saved language settings on mount
  useEffect(() => {
    if (typeof document !== 'undefined') {
      // Kurdish and Arabic use RTL direction
      document.documentElement.dir = (language === 'ar' || language === 'ku') ? 'rtl' : 'ltr'
      document.documentElement.lang = language
    }
  }, [language])

  const changeLanguage = (newLanguage: Language) => {
    console.log('Context: Changing language to:', newLanguage)
    setLanguage(newLanguage)

    // Save to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('pyrotame-language', newLanguage)
    }

    // Update document direction for Arabic and Kurdish
    if (typeof document !== 'undefined') {
      document.documentElement.dir = (newLanguage === 'ar' || newLanguage === 'ku') ? 'rtl' : 'ltr'
      document.documentElement.lang = newLanguage
    }
  }

  const t = (key: string): string => {
    if (!isLoaded || !translations[language]) {
      console.log('Translation not ready:', { isLoaded, language, hasTranslations: !!translations[language] })
      return key
    }

    const keys = key.split('.')
    let value: any = translations[language]

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        console.warn(`Translation key not found: ${key}`)
        return key
      }
    }

    return typeof value === 'string' ? value : key
  }

  return (
    <TranslationContext.Provider value={{ language, changeLanguage, t, isLoaded }}>
      {children}
    </TranslationContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(TranslationContext)
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider')
  }
  return context
}
