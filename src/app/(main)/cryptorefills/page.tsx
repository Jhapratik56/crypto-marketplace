"use client";

import { useEffect, useMemo, useState } from "react";

type CryptoRefillsProduct = {
	id: string;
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

type ProductsResponse = {
	count: number;
	products: CryptoRefillsProduct[];
	error?: string;
};

const formatCategory = (value: string) =>
	value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function CryptoRefillsPage() {
	const [products, setProducts] = useState<CryptoRefillsProduct[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [search, setSearch] = useState("");
	const [category, setCategory] = useState("all");
	const [selectedCountry] = useState("US");

	useEffect(() => {
		let cancelled = false;

		async function loadProducts() {
			try {
				setLoading(true);
				setError("");

				const response = await fetch(`/api/cryptorefills/products?country=${selectedCountry}&coin=USDC`, {
					cache: "no-store",
				});

				const data = (await response.json()) as ProductsResponse;

				if (!response.ok) {
					throw new Error(data.error || "Unable to load products.");
				}

				if (!cancelled) {
					setProducts(data.products || []);
				}
			} catch (err) {
				if (!cancelled) {
					setError(err instanceof Error ? err.message : "Something went wrong while loading products.");
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		}

		void loadProducts();

		return () => {
			cancelled = true;
		};
	}, [selectedCountry]);

	const categories = useMemo(() => {
		return Array.from(
			new Set(products.map((product) => product.category).filter((value): value is string => Boolean(value))),
		).sort();
	}, [products]);

	const filteredProducts = useMemo(() => {
		const query = search.trim().toLowerCase();

		return products.filter((product) => {
			const matchesCategory = category === "all" || product.category === category;

			const matchesSearch =
				!query ||
				product.brand?.toLowerCase().includes(query) ||
				product.family?.toLowerCase().includes(query) ||
				product.product_id?.toLowerCase().includes(query) ||
				product.category?.toLowerCase().includes(query);

			return matchesCategory && matchesSearch;
		});
	}, [products, search, category]);

	return (
		<div className="min-h-screen bg-zinc-50 text-zinc-900">
			<section className="bg-zinc-950 px-4 py-16 text-white sm:py-20">
				<div className="mx-auto max-w-7xl">
					<div className="max-w-3xl">
						<span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300">
							CryptoRefills Marketplace
						</span>

						<h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
							Shop digital products with <span className="text-emerald-400">USDC.</span>
						</h1>

						<p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
							Explore gift cards, mobile top-ups, and other digital products. Browse available products and
							their denominations in one place.
						</p>

						<div className="mt-8 flex flex-wrap gap-3 text-sm">
							<span className="rounded-lg bg-white/10 px-4 py-2">USDC payments</span>
							<span className="rounded-lg bg-white/10 px-4 py-2">Digital products</span>
							<span className="rounded-lg bg-white/10 px-4 py-2">Live pricing before checkout</span>
						</div>
					</div>
				</div>
			</section>

			<main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
				<div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<h2 className="text-2xl font-bold">Browse products</h2>
						<p className="mt-1 text-sm text-zinc-500">
							Products available for the United States, payable in USDC.
						</p>
					</div>

					<div className="text-sm font-medium text-zinc-600">
						{loading ? "Loading products..." : `${filteredProducts.length} products`}
					</div>
				</div>

				<div className="mb-8 grid gap-4 md:grid-cols-[1fr_260px]">
					<input
						type="search"
						value={search}
						onChange={(event) => setSearch(event.target.value)}
						placeholder="Search brands or products..."
						className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
					/>

					<select
						value={category}
						onChange={(event) => setCategory(event.target.value)}
						className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
					>
						<option value="all">All categories</option>
						{categories.map((item) => (
							<option key={item} value={item}>
								{formatCategory(item)}
							</option>
						))}
					</select>
				</div>

				{error && (
					<div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
						<p className="font-semibold">Unable to load products</p>
						<p className="mt-1">{error}</p>
						<button onClick={() => window.location.reload()} className="mt-3 font-semibold underline">
							Try again
						</button>
					</div>
				)}

				{loading && (
					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
						{Array.from({ length: 8 }).map((_, index) => (
							<div key={index} className="h-64 animate-pulse rounded-2xl border border-zinc-200 bg-white" />
						))}
					</div>
				)}

				{!loading && !error && filteredProducts.length === 0 && (
					<div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
						<h3 className="text-lg font-semibold">No products found</h3>
						<p className="mt-2 text-sm text-zinc-500">Try another search or select a different category.</p>
						<button
							onClick={() => {
								setSearch("");
								setCategory("all");
							}}
							className="mt-5 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white"
						>
							Clear filters
						</button>
					</div>
				)}

				{!loading && !error && filteredProducts.length > 0 && (
					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
						{filteredProducts.map((product) => (
							<article
								key={product.id}
								className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
							>
								<div className="flex h-36 items-center justify-center bg-zinc-100 p-5">
									{product.logo_url ? (
										// eslint-disable-next-line @next/next/no-img-element
										<img
											src={product.logo_url}
											alt={product.brand || "Product logo"}
											className="max-h-20 max-w-[75%] object-contain"
											loading="lazy"
										/>
									) : (
										<div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-200 text-2xl font-bold text-zinc-500">
											{(product.brand || "P").charAt(0).toUpperCase()}
										</div>
									)}
								</div>

								<div className="p-5">
									<div className="flex items-center justify-between gap-2">
										<span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
											USDC
										</span>

										<span className="text-xs text-zinc-500">
											{product.category ? formatCategory(product.category) : "Digital product"}
										</span>
									</div>

									<h3 className="mt-4 line-clamp-1 text-lg font-bold">
										{product.brand || product.family || "Digital product"}
									</h3>

									<p className="mt-1 text-xs text-zinc-500">
										{product.delivery_type ? formatCategory(product.delivery_type) : "Digital delivery"}
									</p>

									{product.range && (
										<div className="mt-5 rounded-xl bg-zinc-50 p-3">
											<p className="text-xs text-zinc-500">Available denomination</p>
											<p className="mt-1 font-semibold">
												{product.range.currency || "USD"} {product.range.min ?? "—"} –{" "}
												{product.range.max ?? "—"}
											</p>
										</div>
									)}

									<div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
										<span className="text-xs text-zinc-500">
											{product.is_dynamic ? "Variable amount" : "Fixed amount"}
										</span>

										<span className="text-xs font-semibold text-emerald-700">{product.coin || "USDC"}</span>
									</div>

									<button
										type="button"
										disabled
										title="Live quote and checkout are the next integration step"
										className="mt-4 w-full cursor-not-allowed rounded-xl bg-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-500"
									>
										Checkout coming next
									</button>
								</div>
							</article>
						))}
					</div>
				)}
			</main>
		</div>
	);
}
