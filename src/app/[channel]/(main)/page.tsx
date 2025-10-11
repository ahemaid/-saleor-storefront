import { ProductListByCollectionDocument } from "@/gql/graphql";
import { executeGraphQL } from "@/lib/graphql";
import { ProductList } from "@/ui/components/ProductList";
import { getRequestLocale } from "@/lib/i18n/server";
import { localeToLanguageCode } from "@/lib/i18n/languageCode";

export const metadata = {
	title: "Qalami Storefront, powered by SensGAi.com",
	description:
		"Storefront Next.js Example for building performant e-commerce experiences with Saleor - the composable, headless commerce platform for global brands.",
};

async function Page(props: { params: Promise<{ channel: string }> }) {
	const params = await props.params;
	const locale = await getRequestLocale();
	const languageCode = localeToLanguageCode(locale);

	const data = await executeGraphQL(ProductListByCollectionDocument, {
		variables: {
			slug: "featured-products",
			channel: params.channel,
			languageCode,
		},
		revalidate: 60,
	});

	if (!data.collection?.products) {
		return null;
	}

	const products = data.collection?.products.edges.map(({ node: product }) => product);

	return (
		<section className="mx-auto max-w-7xl p-8 pb-16">
			<h2 className="sr-only">Product list</h2>
			<ProductList products={products} />
		</section>
	);
}

export default { Page };
