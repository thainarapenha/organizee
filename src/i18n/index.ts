import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import en from "./locales/en/translation.json"
import ptBR from "./locales/pt-BR/translation.json"

const resources = {
  "pt-BR": { translation: ptBR },
  en: { translation: en },
} as const

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "pt-BR",
    fallbackLng: "pt-BR",
    defaultNS: "translation",
    interpolation: {
      escapeValue: false,
    },
  })
}

export type TranslationKey = keyof typeof ptBR
export { resources }
export default i18n

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation"
    resources: {
      translation: typeof ptBR
    }
  }
}
