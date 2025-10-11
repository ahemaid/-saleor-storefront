import { cookies, headers } from "next/headers";
import { getDictionary , type Messages } from "@/lib/i18n";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n/locales";

function isValidLocale(locale: string): locale is Locale {
	return SUPPORTED_LOCALES.includes(locale as Locale);
}

export async function getRequestLocale(): Promise<Locale> {
	const store = await cookies();
	const cookieLocale = store.get("locale")?.value;

	if (cookieLocale && isValidLocale(cookieLocale)) {
		return cookieLocale;
	}

	const hdrs = await headers();
	const accept = hdrs.get("accept-language") || "";
	const first = accept.split(",")[0]?.trim() || DEFAULT_LOCALE;
	const base = first.split("-")[0];

	return isValidLocale(base) ? base : DEFAULT_LOCALE;
}

export async function getMessagesForRequest(): Promise<Messages> {
	const locale = await getRequestLocale();
	return getDictionary(locale);
}
