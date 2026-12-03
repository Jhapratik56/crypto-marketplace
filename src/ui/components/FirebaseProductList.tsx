import Link from "next/link";
import type { Product } from "@/types/product";
import { ProductImageWrapper } from "@/ui/atoms/ProductImageWrapper";

function formatPrice(price: number) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
	}).format(price);
}

function isValidImageSrc(src?: string): boolean {
	if (!src || typeof src !== "string") return false;

	const value = src.trim();

	if (value.startsWith("/") && !value.startsWith("//")) {
		return true;
	}

	try {
		const url = new URL(value);
		return url.protocol === "https:" || url.protocol === "http:";
	} catch {
		return false;
	}
}

export function FirebaseProductList({ products }: { products: Product[] }) {
	if (products.length === 0) {
		return <p className="py-12 text-center text-neutral-500">No products available right now.</p>;
	}

	return (
		<ul
			role="list"
			data-testid="FirebaseProductList"
			className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
		>
			{products.map((product, index) => {
				const image = product.images?.find(isValidImageSrc);

				return (
					<li key={product.id ?? product.slug}>
						<Link href={`/products/${product.slug}`} className="group block">
							<div>
								{image ? (
									<ProductImageWrapper
										loading={index < 6 ? "eager" : "lazy"}
										src={image}
										alt={product.imageAlts?.[product.images.indexOf(image)] || product.name}
										width={512}
										height={512}
										sizes="512px"
										priority={index < 6}
									/>
								) : (
									<div className="flex aspect-square items-center justify-center rounded-xl bg-neutral-100 text-sm text-neutral-400">
										No image available
									</div>
								)}

								<div className="mt-3 flex items-start justify-between gap-3">
									<div className="min-w-0 flex-1">
										<h3 className="line-clamp-2 min-h-[40px] text-sm font-semibold leading-5 text-neutral-900 transition group-hover:text-neutral-600">
											{product.name}
										</h3>

										<p className="mt-1 truncate text-sm text-neutral-500">
											{product.brand || product.categoryId || ""}
										</p>
									</div>

									<p className="shrink-0 text-sm font-semibold text-neutral-900">
										{formatPrice(product.price)}
									</p>
								</div>
							</div>
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
