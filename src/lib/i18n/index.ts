import { ar } from "./dictionaries/ar";
import { en } from "./dictionaries/en";
import { DEFAULT_LOCALE, type Locale, SUPPORTED_LOCALES } from "./locales";

const dictionaries: Record<Locale, typeof en> = {
	en,
	ar,
};

export function getDictionary(locale: string): typeof en {
	const base = (locale?.split("-")?.[0] || DEFAULT_LOCALE) as Locale;
	return dictionaries[SUPPORTED_LOCALES.includes(base) ? base : DEFAULT_LOCALE];
}

export type Messages = ReturnType<typeof getDictionary>;
