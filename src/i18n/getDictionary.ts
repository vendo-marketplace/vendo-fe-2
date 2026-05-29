import "server-only"
import type { Locale } from "./config"

const dictionaries = {
  uk: () => import("./dictionaries/uk.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
}

export const getDictionary = (locale: Locale) => dictionaries[locale]()
