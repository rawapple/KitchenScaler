import en from "./en.json";
import fr from "./fr.json";

const dictionaries = {
  en,
  fr,
};

export type Locale = keyof typeof dictionaries;
export type Dictionary = typeof en;

export function getDictionary(locale: string): Dictionary {
  if (locale === "fr") return dictionaries.fr;
  return dictionaries.en;
}
