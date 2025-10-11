"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
	SUPPORTED_LOCALES,
	type Locale,
} from "/Users/ahemid/Documents/Dev/-saleor-storefront/src/lib/i18n/locales";

export async function setLocale(locale: Locale, returnTo?: string) {
	const store = await cookies();
	const next = SUPPORTED_LOCALES.includes(locale) ? locale : SUPPORTED_LOCALES[0];
	store.set("locale", next, { path: "/", httpOnly: false });
	redirect(returnTo || "/");
}
