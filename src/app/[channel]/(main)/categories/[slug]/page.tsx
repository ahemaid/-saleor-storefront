import { notFound } from "next/navigation";
import { type ResolvingMetadata, type Metadata } from "next";
import { ProductListByCategoryDocument } from "@/gql/graphql";
import { executeGraphQL } from "@/lib/graphql";
import { ProductList } from "@/ui/components/ProductList";
import { getRequestLocale } from "@/lib/i18n/server";
import { localeToLanguageCode } from "@/lib/i18n/languageCode";

export const generateMetadata = async (
	props: { params: Promise<{ slug: string; channel: string }> },
	parent: ResolvingMetadata,
): Promise<Metadata> => {
	const params = await props.params;
	const locale = await getRequestLocale();
	const languageCode = localeToLanguageCode(locale);

	const { category } = await executeGraphQL(ProductListByCategoryDocument, {
		variables: { slug: params.slug, channel: params.channel, languageCode },
		revalidate: 60,
	});

	const categoryName = category?.translation?.name || category?.name;
	const categorySeoTitle = category?.seoTitle;
	const categorySeoDescription = category?.seoDescription;

	return {
		title: `${categoryName || "Category"} | ${categorySeoTitle || (await parent).title?.absolute}`,
		description: categorySeoDescription || category?.description || categorySeoTitle || categoryName,
	};
};

async function Page(props: { params: Promise<{ slug: string; channel: string }> }) {
	const params = await props.params;
	const locale = await getRequestLocale();
	const languageCode = localeToLanguageCode(locale);

	const { category } = await executeGraphQL(ProductListByCategoryDocument, {
		variables: { slug: params.slug, channel: params.channel, languageCode },
		revalidate: 60,
	});

	if (!category || !category.products) {
		notFound();
	}

	const { name, products } = category;
	const categoryName = category.translation?.name || name;

	return (
		<div className="mx-auto max-w-7xl p-8 pb-16">
			<h1 className="pb-8 text-xl font-semibold">{categoryName}</h1>
			<ProductList products={products.edges.map((e) => e.node)} />
		</div>
	);
}

export default { Page };
