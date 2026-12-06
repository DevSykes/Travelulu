import type { Language, Translations } from "../interfaces/interface";
import { localsEN } from "./EN";
import { localsES } from "./ES";

export const locals: Record<Language, Translations> = {
  en: localsEN,
  es: localsES,
};

export const getTranslation = (lang?: string): Translations => {
  if (lang === "en" || lang === "es") {
    return locals[lang];
  }
  return locals.es;
};
