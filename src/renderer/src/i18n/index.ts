import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import es from './locales/es.json'

const initI18n = async () => {
  let systemLanguage = 'en'
  
  try {
    if (window.electronAPI?.system?.getLanguage) {
      systemLanguage = await window.electronAPI.system.getLanguage()
    }
  } catch (error) {
    console.warn('Failed to detect system language, using default:', error)
  }

  await i18n
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        es: { translation: es }
      },
      lng: systemLanguage,
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false
      }
    })
  
  return i18n
}

// Export the initialization promise
export default initI18n()