"use client";

import { useTransition } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { setLocale } from "/Users/ahemid/Documents/Dev/-saleor-storefront/src/app/actions/set-locale";
import {
	SUPPORTED_LOCALES,
	type Locale,
} from "/Users/ahemid/Documents/Dev/-saleor-storefront/src/lib/i18n/locales";

export function LanguageSwitcher({ current }: { current: string }) {
	const pathname = usePathname();
	const search = useSearchParams();
	const [pending, startTransition] = useTransition();

	const returnTo = `${pathname}${search?.size ? `?${search.toString()}` : ""}`;

	return (
		<select
			aria-label="Language"
			className="rounded border border-neutral-300 bg-white px-2 py-1 text-sm"
			defaultValue={current}
			disabled={pending}
			onChange={(e) => startTransition(() => setLocale(e.target.value as Locale, returnTo))}
		>
			{SUPPORTED_LOCALES.map((loc) => (
				<option key={loc} value={loc}>
					{loc === "en" ? "English" : loc === "ar" ? "العربية" : loc}
				</option>
			))}
		</select>
	);
}
