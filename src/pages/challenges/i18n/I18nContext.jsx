import { createContext, useContext, useState } from 'react'

const translations = {
  es: {
    greeting: 'Hola',
    farewell: 'Adiós',
    question: '¿Cómo estás?',
    toggle: 'Switch to English',
  },
  en: {
    greeting: 'Hello',
    farewell: 'Goodbye',
    question: 'How are you?',
    toggle: 'Cambiar a español',
  },
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState('es')
  const t = (key) => translations[locale][key] ?? key
  const toggleLocale = () => setLocale((l) => (l === 'es' ? 'en' : 'es'))
  return (
    <I18nContext.Provider value={{ locale, t, toggleLocale }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useTranslation() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useTranslation debe usarse dentro de I18nProvider')
  return ctx
}
