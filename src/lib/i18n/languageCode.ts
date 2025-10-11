import { LanguageCodeEnum } from "@/gql/graphql";

export function localeToLanguageCode(locale: string): LanguageCodeEnum {
	const base = (locale?.split("-")?.[0] || "en").toLowerCase();
	switch (base) {
		case "ar":
			return LanguageCodeEnum.Ar;
		default:
			return LanguageCodeEnum.En;
	}
}
