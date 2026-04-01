import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getLangDirection } from '@/i18n/config'

export function useLangDirection() {
  const { i18n } = useTranslation()
  const [direction, setDirection] = useState<'ltr' | 'rtl'>(
    getLangDirection(i18n.language)
  )

  useEffect(() => {
    const handleLanguageChanged = (lng: string) => {
      const newDirection = getLangDirection(lng)
      setDirection(newDirection)
      document.documentElement.dir = newDirection
      document.documentElement.lang = lng
    }

    i18n.on('languageChanged', handleLanguageChanged)

    return () => {
      i18n.off('languageChanged', handleLanguageChanged)
    }
  }, [i18n])

  return direction
}
