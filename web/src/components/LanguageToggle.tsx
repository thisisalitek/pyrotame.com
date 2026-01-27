import { useState } from 'react'
import { Globe, ChevronDown } from 'lucide-react'
import { useTranslation } from '@/hooks/useTranslation'

const languages = [
  { code: 'en' as const, name: 'English', flag: '🇺🇸' },
  { code: 'ar' as const, name: 'العربية', flag: '🇸🇦' },
  { code: 'ku' as const, name: 'کوردی', flag: '🏴' },
]

export function LanguageToggle() {
  const [isOpen, setIsOpen] = useState(false)
  const { language, changeLanguage } = useTranslation()

  const currentLang = languages.find(lang => lang.code === language) || languages[0]

  const handleLanguageChange = (newLanguage: typeof languages[0]) => {
    console.log('Changing language to:', newLanguage.code)
    changeLanguage(newLanguage.code)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-pyrotame-blue"
      >
        <Globe className="h-4 w-4" />
        <span className="text-sm font-medium">{currentLang.flag}</span>
        <ChevronDown className="h-3 w-3" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="py-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang)}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2 ${
                  currentLang.code === lang.code
                    ? 'bg-pyrotame-blue/10 text-pyrotame-blue dark:text-pyrotame-orange'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
