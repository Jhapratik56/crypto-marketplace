import { Inter } from "next/font/google";

//import "D:\saurya ecommerce\saleor-storefront\src\app\globals.css";
import { type ReactNode } from "react";
import { type Metadata } from "next";
import Script from "next/script";
import { AuthProvider } from "@/ui/components/AuthProvider";
import { DraftModeNotification } from "@/ui/components/DraftModeNotification";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: "All The Cart",
	description: "Shop online at All The Cart.",
	metadataBase: process.env.NEXT_PUBLIC_STOREFRONT_URL
		? new URL(process.env.NEXT_PUBLIC_STOREFRONT_URL)
		: undefined,
};

export default function RootLayout(props: { children: ReactNode }) {
	const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

	return (
		<html lang="en" className="min-h-[100dvh]">
			<body className={`${inter.className} min-h-[100dvh]`}>
				<AuthProvider>{props.children}</AuthProvider>
				<DraftModeNotification />

				{adsenseClient && (
					<Script
						async
						src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
						crossOrigin="anonymous"
						strategy="afterInteractive"
					/>
				)}
			</body>
		</html>
	);
}
