import { type Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PriceQuote } from "./price-quote";
import { adminDb } from "@/lib/firebase-admin";
import { getProductDocumentIdFromSlug } from "@/lib/cryptorefills-slug";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Product = {
	country_code?: string;
	category?: string;
	kind?: string;
	brand?: string;
	brand_id?: string;
	family?: string;
	logo_url?: string;
	product_id?: string;
	coin?: string;
	payment_method?: string;
	is_dynamic?: boolean;
	range?: {
		min?: number;
		max?: number;
		currency?: string;
		step_size?: number;
		default?: string | number;
	} | null;
	face_value?: unknown;
	benefits?: unknown;
	delivery_type?: string;
	product_type?: string;
};

type Props = {
	params: { slug: string };
};

async function getProduct(slug: string): Promise<Product | null> {
	const documentId = getProductDocumentIdFromSlug(slug);

	if (!documentId) return null;

	const snapshot = await adminDb.collection("cryptorefills_products").doc(documentId).get();

	if (!snapshot.exists) return null;

	const product = snapshot.data() as Product;

	if (product.country_code !== "US" || product.coin !== "USDC") {
		return null;
	}

	return product;
}

function getSiteUrl() {
	return (process.env.NEXT_PUBLIC_STOREFRONT_URL || "https://allthecart.com").replace(/\/+$/, "");
}

function formatCategory(value?: string) {
	return (value || "Digital product").replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getDefaultValue(product: Product): number {
	const range = product.range;

	if (!range) return 0;

	const configuredDefault = Number(range.default);

	if (
		Number.isFinite(configuredDefault) &&
		configuredDefault >= (range.min ?? 0) &&
		configuredDefault <= (range.max ?? Infinity)
	) {
		return configuredDefault;
	}

	return range.min ?? 0;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const product = await getProduct(params.slug);

	if (!product) {
		return {
			title: "Product Not Found | All The Cart",
			robots: { index: false, follow: false },
		};
	}

	const name = product.brand || product.family || "Digital Product";
	const category = formatCategory(product.category);
	const title = `${name} ${category} with USDC | All The Cart`;
	const description =
		`Explore ${name} ${category.toLowerCase()} available through All The Cart. ` +
		"View product details and available denominations. Pay with USDC.";

	const canonical = `${getSiteUrl()}/cryptorefills/product/${params.slug}`;

	return {
		title,
		description,
		alternates: { canonical },
		openGraph: {
			title,
			description,
			url: canonical,
			type: "website",
			images: product.logo_url ? [product.logo_url] : [],
		},
		twitter: {
			card: product.logo_url ? "summary_large_image" : "summary",
			title,
			description,
			images: product.logo_url ? [product.logo_url] : [],
		},
	};
}

export default async function CryptoRefillsProductPage({ params }: Props) {
	const product = await getProduct(params.slug);

	if (!product) notFound();

	const name = product.brand || product.family || "Digital Product";
	const category = formatCategory(product.category);
	const canonical = `${getSiteUrl()}/cryptorefills/product/${params.slug}`;

	const description =
		`${name} is available in the All The Cart USDC digital product catalog. ` +
		"Choose a denomination to retrieve its current price.";

	const range = product.range;
	const defaultValue = getDefaultValue(product);

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Product",
		name,
		description,
		sku: product.product_id,
		category,
		image: product.logo_url || undefined,
		brand: {
			"@type": "Brand",
			name,
		},
		url: canonical,
	};

	return (
		<main className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900 sm:px-6 lg:px-8">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
				}}
			/>

			<div className="mx-auto max-w-5xl">
				<Link href="/cryptorefills" className="text-sm font-semibold text-emerald-700 hover:underline">
					← Back to CryptoRefills products
				</Link>

				<article className="mt-6 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
					<div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[280px_1fr]">
						<div className="min-h-64 flex items-center justify-center rounded-2xl bg-zinc-100 p-8">
							{product.logo_url ? (
								// eslint-disable-next-line @next/next/no-img-element
								<img
									src={product.logo_url}
									alt={`${name} logo`}
									className="max-h-48 max-w-full object-contain"
								/>
							) : (
								<span className="text-6xl font-bold text-zinc-400">{name.charAt(0).toUpperCase()}</span>
							)}
						</div>

						<div>
							<div className="flex flex-wrap gap-2">
								<span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
									USDC
								</span>
								<span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
									{category}
								</span>
							</div>

							<h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{name}</h1>

							<p className="mt-4 leading-7 text-zinc-600">{description}</p>

							{range && (
								<div className="mt-7 rounded-2xl bg-zinc-50 p-5">
									<h2 className="text-sm font-semibold text-zinc-600">Available denomination</h2>

									<p className="mt-2 text-2xl font-bold">
										{range.currency || "USD"} {range.min ?? "—"} – {range.max ?? "—"}
									</p>

									{range.step_size !== undefined && (
										<p className="mt-2 text-sm text-zinc-500">Step size: {range.step_size}</p>
									)}
								</div>
							)}

							{range &&
								typeof range.min === "number" &&
								typeof range.max === "number" &&
								range.max >= range.min && (
									<PriceQuote
										brandName={name}
										countryCode={product.country_code || "US"}
										currency={range.currency || "USD"}
										min={range.min}
										max={range.max}
										step={range.step_size || 1}
										defaultValue={defaultValue}
									/>
								)}

							<dl className="mt-7 grid grid-cols-2 gap-4 border-t border-zinc-100 pt-6">
								<div>
									<dt className="text-xs text-zinc-500">Delivery</dt>
									<dd className="mt-1 text-sm font-semibold">{formatCategory(product.delivery_type)}</dd>
								</div>

								<div>
									<dt className="text-xs text-zinc-500">Payment</dt>
									<dd className="mt-1 text-sm font-semibold">USDC</dd>
								</div>

								<div>
									<dt className="text-xs text-zinc-500">Product type</dt>
									<dd className="mt-1 text-sm font-semibold">{formatCategory(product.product_type)}</dd>
								</div>

								<div>
									<dt className="text-xs text-zinc-500">Country</dt>
									<dd className="mt-1 text-sm font-semibold">United States</dd>
								</div>
							</dl>

							<p className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
								Prices are retrieved live from CryptoRefills. The displayed quote is indicative until the
								order is validated and created. The final amount and availability may change.
							</p>
						</div>
					</div>
				</article>
			</div>
		</main>
	);
}
