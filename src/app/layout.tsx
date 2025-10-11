/* eslint-disable import/no-default-export */
import { Inter } from "next/font/google";
import "./globals.css";
import { Suspense, type ReactNode } from "react";
import { type Metadata } from "next";
import { isRtlLocale } from "@/lib/i18n/locales";
import { getRequestLocale } from "@/lib/i18n/server";
import { DraftModeNotification } from "@/ui/components/DraftModeNotification";
import { LanguageSwitcher } from "@/ui/components/LanguageSwitcher";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: "Saleor Storefront example",
	description: "Starter pack for building performant e-commerce experiences with Saleor.",
	metadataBase: process.env.NEXT_PUBLIC_STOREFRONT_URL
		? new URL(process.env.NEXT_PUBLIC_STOREFRONT_URL)
		: undefined,
};

async function RootLayout(props: { children: ReactNode }) {
	const { children } = props;
	const locale = await getRequestLocale();
	const dir = isRtlLocale(locale) ? "rtl" : "ltr";
	const lang = locale.split("-")[0];

	return (
		<html lang={lang} dir={dir} className="min-h-dvh">
			<body className={`${inter.className} min-h-dvh`}>
				{children}
				<Suspense>
					<DraftModeNotification />
				</Suspense>
				<div className="fixed bottom-4 right-4 z-50">
					<LanguageSwitcher current={lang} />
				</div>
			</body>
		</html>
	);
}

export default RootLayout;
