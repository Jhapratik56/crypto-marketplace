import { cache } from "react";
import { notFound } from "next/navigation";
import { type Metadata } from "next";
import { type WithContext, type Product as ProductLd } from "schema-dts";
import { AddToCart } from "./AddToCart";
import { getProductBySlug, getProducts } from "@/lib/products-server";
import { ProductImageWrapper } from "@/ui/atoms/ProductImageWrapper";

export const revalidate = 60;

// one Firestore read shared by metadata + page
const getProduct = cache(async (slug: string) => getProductBySlug(decodeURIComponent(slug)));

const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export async function generateStaticParams() {
	const products = await getProducts();
	return products.slice(0, 20).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
	const product = await getProduct(params.slug);
	if (!product) notFound();

	return {
		title: product.name,
		description: product.description?.slice(0, 160) || product.name,
		alternates: {
			canonical: process.env.NEXT_PUBLIC_STOREFRONT_URL
				? process.env.NEXT_PUBLIC_STOREFRONT_URL + `/products/${encodeURIComponent(params.slug)}`
				: undefined,
		},
		openGraph: product.images?.[0] ? { images: [{ url: product.images[0], alt: product.name }] } : null,
	};
}

export default async function Page({ params }: { params: { slug: string } }) {
	const product = await getProduct(params.slug);
	if (!product || product.status !== "active") notFound();

	const firstImage = product.images?.[0];
	const inStock = product.stock > 0;
	const onSale = product.comparePrice && product.comparePrice > product.price;

	const productJsonLd: WithContext<ProductLd> = {
		"@context": "https://schema.org",
		"@type": "Product",
		name: product.name,
		image: firstImage,
		description: product.description || product.name,
		sku: product.sku,
		offers: {
			"@type": "Offer",
			availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
			priceCurrency: "USD",
			price: product.price,
		},
	};

	return (
		<section className="mx-auto grid max-w-7xl p-8">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
			/>
			<div className="grid gap-2 sm:grid-cols-2">
				{firstImage && (
					<ProductImageWrapper
						priority={true}
						alt={product.name}
						width={1024}
						height={1024}
						src={firstImage}
					/>
				)}

				<div className="flex flex-col pt-6 sm:px-6 sm:pt-0">
					<h1 className="mb-4 text-3xl font-bold tracking-tight text-neutral-900">{product.name}</h1>

					<p
						className="mb-8 flex items-center gap-3 text-sm font-medium text-neutral-900"
						data-testid="ProductElement_Price"
					>
						<span className="text-lg">{money(product.price)}</span>
						{onSale && <span className="text-neutral-400 line-through">{money(product.comparePrice!)}</span>}
					</p>

					{product.description && (
						<p className="mb-8 whitespace-pre-line text-neutral-700">{product.description}</p>
					)}

					<p className={`mb-4 text-sm ${inStock ? "text-green-700" : "text-red-600"}`}>
						{inStock ? "In stock" : "Out of stock"}
					</p>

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
			</div>
		</section>
	);
}
