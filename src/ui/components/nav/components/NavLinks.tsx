import Link from "next/link";
import { NavLink } from "./NavLink";
import { executeGraphQL } from "@/lib/graphql";
import { MenuGetBySlugDocument } from "@/gql/graphql";
import { getRequestLocale , getMessagesForRequest } from "@/lib/i18n/server";
import { localeToLanguageCode } from "@/lib/i18n/languageCode";

// const t = (await getMessagesForRequest()).nav;

export const NavLinks = async ({ channel }: { channel: string }) => {
	const locale = await getRequestLocale();
	const languageCode = localeToLanguageCode(locale);

	const navLinks = await executeGraphQL(MenuGetBySlugDocument, {
		variables: { slug: "navbar", channel, languageCode },
		revalidate: 0,
	});
	const t = (await getMessagesForRequest()).nav;
	return (
		<>
			<NavLink href="/products">{t.all}</NavLink>
			{navLinks.menu?.items?.map((item) => {
				const itemName = item.translation?.name || item.name;
				if (item.category) {
					const categoryName = item.category.translation?.name || item.category.name;
					return (
						<NavLink key={item.id} href={`/categories/${item.category.slug}`}>
							{categoryName}
						</NavLink>
					);
				}
				if (item.collection) {
					const collectionName = item.collection.translation?.name || item.collection.name;
					return (
						<NavLink key={item.id} href={`/collections/${item.collection.slug}`}>
							{collectionName}
						</NavLink>
					);
				}
				if (item.page) {
					const pageTitle = item.page.translation?.title || item.page.title;
					return (
						<NavLink key={item.id} href={`/pages/${item.page.slug}`}>
							{pageTitle}
						</NavLink>
					);
				}
				if (item.url) {
					return (
						<Link key={item.id} href={item.url}>
							{itemName}
						</Link>
					);
				}
				return null;
			})}
		</>
	);
};
