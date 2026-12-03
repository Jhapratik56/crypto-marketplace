import { cache } from "react";
import { notFound } from "next/navigation";
import { type Metadata } from "next";
import { type WithContext, type Product as ProductLd } from "schema-dts";
import { AddToCart } from "./AddToCart";
import { getProductBySlug, getProducts } from "@/lib/products-server";
import { ProductImageWrapper } from "@/ui/atoms/ProductImageWrapper";

export const revalidate = 60;

const getProduct = cache(async (slug: string) => getProductBySlug(decodeURIComponent(slug)));

const money = (n: number) =>
	new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
	}).format(n);

function isValidImageSrc(src?: string): boolean {
	if (!src || typeof src !== "string") return false;

	const value = src.trim();

	if (value.startsWith("/") && !value.startsWith("//")) return true;

	try {
		const url = new URL(value);
		return url.protocol === "https:" || url.protocol === "http:";
	} catch {
		return false;
	}
}

export async function generateStaticParams() {
	const products = await getProducts();

	return products.slice(0, 20).map((product) => ({
		slug: product.slug,
	}));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
	const product = await getProduct(params.slug);

	if (!product || product.status !== "active") {
		notFound();
	}

	const images = Array.isArray(product.images) ? product.images.filter(isValidImageSrc) : [];

	const siteUrl = process.env.NEXT_PUBLIC_STOREFRONT_URL;

	return {
		title: product.seoTitle || product.name,
		description: product.seoDescription || product.description?.slice(0, 160) || product.name,
		keywords: product.keywords,
		alternates: {
			canonical: siteUrl ? `${siteUrl}/products/${encodeURIComponent(params.slug)}` : undefined,
		},
		openGraph: {
			title: product.seoTitle || product.name,
			description: product.seoDescription || product.description || product.name,
			type: "website",
			images: images.length ? [{ url: images[0], alt: product.name }] : [],
		},
	};
}

export default async function Page({ params }: { params: { slug: string } }) {
	const product = await getProduct(params.slug);

	if (!product || product.status !== "active") {
		notFound();
	}

	const images = Array.isArray(product.images) ? product.images.filter(isValidImageSrc) : [];

	const firstImage = images[0];
	const inStock = product.stock > 0;
	const onSale = typeof product.comparePrice === "number" && product.comparePrice > product.price;

	const discount = onSale
		? Math.round(((product.comparePrice! - product.price) / product.comparePrice!) * 100)
		: 0;

	const productJsonLd: WithContext<ProductLd> = {
		"@context": "https://schema.org",
		"@type": "Product",
		name: product.name,
		image: images,
		description: product.description || product.name,
		sku: product.sku,
		brand: product.brand
			? {
					"@type": "Brand",
					name: product.brand,
			  }
			: undefined,
		offers: {
			"@type": "Offer",
			availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
			priceCurrency: "USD",
			price: product.price,
			url: `${process.env.NEXT_PUBLIC_STOREFRONT_URL || ""}/products/${encodeURIComponent(product.slug)}`,
		},
	};

	return (
		<main className="min-h-screen bg-gray-50">
			<section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(productJsonLd),
					}}
				/>

				{/* Breadcrumb */}
				<nav className="mb-6 text-sm text-gray-500">
					<a href="/" className="hover:text-black">
						Home
					</a>
					<span className="mx-2">/</span>
					<span className="text-gray-900">{product.name}</span>
				</nav>

				{/* Product section */}
				<div className="grid gap-8 rounded-xl bg-white p-4 shadow-sm md:grid-cols-2 md:p-8 lg:gap-12">
					{/* Product images */}
					<div>
						<div className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-lg bg-gray-50 p-4 sm:min-h-[480px]">
							{firstImage ? (
								<ProductImageWrapper
									priority
									alt={product.imageAlts?.[product.images.indexOf(firstImage)] || product.name}
									width={1024}
									height={1024}
									src={firstImage}
								/>
							) : (
								<div className="flex h-80 w-full items-center justify-center text-gray-400">
									No product image available
								</div>
							)}
						</div>

						{images.length > 1 && (
							<div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
								{images.slice(0, 5).map((image, index) => (
									<div
										key={`${image}-${index}`}
										className="overflow-hidden rounded-lg border border-gray-200 bg-white p-2"
									>
										<ProductImageWrapper
											alt={
												product.imageAlts?.[product.images.indexOf(image)] ||
												`${product.name} image ${index + 1}`
											}
											width={160}
											height={160}
											src={image}
										/>
									</div>
								))}
							</div>
						)}
					</div>

					{/* Product information */}
					<div className="flex flex-col">
						{product.brand && (
							<p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
								{product.brand}
							</p>
						)}

						<h1 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">{product.name}</h1>

						<div className="my-5 border-b border-gray-100 pb-5">
							<div className="flex flex-wrap items-center gap-3">
								<span className="text-3xl font-bold text-orange-600" data-testid="ProductElement_Price">
									{money(product.price)}
								</span>

								{onSale && (
									<>
										<span className="text-lg text-gray-400 line-through">{money(product.comparePrice!)}</span>
										<span className="rounded bg-orange-100 px-2 py-1 text-sm font-semibold text-orange-700">
											-{discount}%
										</span>
									</>
								)}
							</div>

							{onSale && (
								<p className="mt-2 text-sm text-green-700">
									You save {money(product.comparePrice! - product.price)}
								</p>
							)}
						</div>

						{/* Availability */}
						<div className="mb-5 flex items-center gap-2">
							<span className={`h-2.5 w-2.5 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"}`} />
							<span className={`text-sm font-medium ${inStock ? "text-green-700" : "text-red-600"}`}>
								{inStock ? `In stock (${product.stock} available)` : "Out of stock"}
							</span>
						</div>

						{/* Product details */}
						<div className="mb-6 space-y-3 rounded-lg bg-gray-50 p-4">
							<div className="flex justify-between gap-4 text-sm">
								<span className="text-gray-500">SKU</span>
								<span className="font-medium text-gray-900">{product.sku}</span>
							</div>

							{product.categoryId && (
								<div className="flex justify-between gap-4 text-sm">
									<span className="text-gray-500">Category</span>
									<span className="font-medium text-gray-900">{product.categoryId}</span>
								</div>
							)}

							{product.brand && (
								<div className="flex justify-between gap-4 text-sm">
									<span className="text-gray-500">Brand</span>
									<span className="font-medium text-gray-900">{product.brand}</span>
								</div>
							)}
						</div>

						{/* Add to cart */}
						<div className="mb-8">
							<AddToCart
								disabled={!inStock}
								item={{
									id: product.id!,
									slug: product.slug,
									name: product.name,
									price: product.price,
									image: firstImage,
									stock: product.stock,
								}}
							/>
						</div>

						{/* Shopping reassurance */}
						<div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-5">
							<div className="rounded-lg bg-gray-50 p-3">
								<p className="text-sm font-semibold text-gray-900">Secure checkout</p>
								<p className="mt-1 text-xs text-gray-500">Secure payment processing</p>
							</div>

							<div className="rounded-lg bg-gray-50 p-3">
								<p className="text-sm font-semibold text-gray-900">Customer support</p>
								<p className="mt-1 text-xs text-gray-500">We are here to help</p>
							</div>
						</div>
					</div>
				</div>

				{/* Product description */}
				{product.description && (
					<section className="mt-8 rounded-xl bg-white p-5 shadow-sm sm:p-8">
						<h2 className="mb-5 border-b border-gray-100 pb-4 text-xl font-bold text-gray-900">
							Product Description
						</h2>

						<div className="whitespace-pre-line text-sm leading-7 text-gray-700 sm:text-base">
							{product.description}
						</div>
					</section>
				)}

				{/* Additional product information */}
				<section className="mt-8 rounded-xl bg-white p-5 shadow-sm sm:p-8">
					<h2 className="mb-5 border-b border-gray-100 pb-4 text-xl font-bold text-gray-900">
						Product Information
					</h2>

					<div className="divide-y divide-gray-100">
						<div className="flex justify-between gap-4 py-3 text-sm">
							<span className="text-gray-500">Product name</span>
							<span className="text-right font-medium text-gray-900">{product.name}</span>
						</div>

						<div className="flex justify-between gap-4 py-3 text-sm">
							<span className="text-gray-500">SKU</span>
							<span className="text-right font-medium text-gray-900">{product.sku}</span>
						</div>

						{product.brand && (
							<div className="flex justify-between gap-4 py-3 text-sm">
								<span className="text-gray-500">Brand</span>
								<span className="text-right font-medium text-gray-900">{product.brand}</span>
							</div>
						)}

						<div className="flex justify-between gap-4 py-3 text-sm">
							<span className="text-gray-500">Availability</span>
							<span className="text-right font-medium text-gray-900">
								{inStock ? "In stock" : "Out of stock"}
							</span>
						</div>
					</div>
				</section>
			</section>
		</main>
	);
}
