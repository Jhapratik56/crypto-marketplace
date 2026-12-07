"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getCryptoRefillsProductSlug } from "@/lib/cryptorefills-slug";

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
	products: CryptoRefillsProduct[];
	hasMore: boolean;
	nextCursor: string | null;
	error?: string;
};

const PAGE_DISPLAY_SIZE = 12;

const formatCategory = (value: string) =>
	value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function CryptoRefillsPage() {
	const [products, setProducts] = useState<CryptoRefillsProduct[]>([]);
	const [visibleCount, setVisibleCount] = useState(PAGE_DISPLAY_SIZE);

	const [loading, setLoading] = useState(true);
	const [loadingMore, setLoadingMore] = useState(false);
	const [backgroundComplete, setBackgroundComplete] = useState(false);

	const [error, setError] = useState("");
	const [search, setSearch] = useState("");
	const [category, setCategory] = useState("all");

	const sentinelRef = useRef<HTMLDivElement>(null);

	// Prevent duplicate product records when pages are appended.
	const addUniqueProducts = useCallback(
		(previous: CryptoRefillsProduct[], incoming: CryptoRefillsProduct[]) => {
			const existingIds = new Set(previous.map((product) => product.id));

			const uniqueIncoming = incoming.filter((product) => {
				if (existingIds.has(product.id)) return false;
				existingIds.add(product.id);
				return true;
			});

			return [...previous, ...uniqueIncoming];
		},
		[],
	);

	useEffect(() => {
		let cancelled = false;

		async function fetchPage(cursor?: string): Promise<ProductsResponse> {
			const params = new URLSearchParams({
				country: "US",
				coin: "USDC",
			});

			if (category !== "all") {
				params.set("category", category);
			}

			if (cursor) {
				params.set("cursor", cursor);
			}

			const response = await fetch(`/api/cryptorefills/products?${params.toString()}`, {
				cache: "no-store",
			});

			const data = (await response.json()) as ProductsResponse;

			if (!response.ok) {
				throw new Error(data.error || "Unable to load products.");
			}

			return data;
		}

		async function loadEntireCatalog() {
			setLoading(true);
			setLoadingMore(false);
			setBackgroundComplete(false);
			setError("");
			setProducts([]);
			setVisibleCount(PAGE_DISPLAY_SIZE);

			try {
				// Fetch the first API page.
				const firstPage = await fetchPage();

				if (cancelled) return;

				setProducts(firstPage.products || []);
				setLoading(false);

				// Fetch all remaining pages in the background.
				let cursor = firstPage.nextCursor;
				let hasMore = firstPage.hasMore;

				while (hasMore && cursor && !cancelled) {
					setLoadingMore(true);

					const nextPage = await fetchPage(cursor);

					if (cancelled) return;

					setProducts((previous) => addUniqueProducts(previous, nextPage.products || []));

					cursor = nextPage.nextCursor;
					hasMore = nextPage.hasMore;
				}

				if (!cancelled) {
					setBackgroundComplete(true);
					setLoadingMore(false);
				}
			} catch (err) {
				if (!cancelled) {
					setError(err instanceof Error ? err.message : "Unable to load products.");
					setLoading(false);
					setLoadingMore(false);
				}
			}
		}

		void loadEntireCatalog();

		return () => {
			cancelled = true;
		};
	}, [category, addUniqueProducts]);

	// Reveal 12 more products when the customer approaches the bottom.
	useEffect(() => {
		const sentinel = sentinelRef.current;

		if (!sentinel || loading) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					setVisibleCount((current) => Math.min(current + PAGE_DISPLAY_SIZE, products.length));
				}
			},
			{
				root: null,
				rootMargin: "400px",
				threshold: 0,
			},
		);

		observer.observe(sentinel);

		return () => observer.disconnect();
	}, [products.length, visibleCount, loading]);

	const categories = useMemo(
		() =>
			Array.from(
				new Set(
					products.map((product) => product.category).filter((value): value is string => Boolean(value)),
				),
			).sort(),
		[products],
	);

	const filteredProducts = useMemo(() => {
		const query = search.trim().toLowerCase();

		if (!query) return products;

		return products.filter((product) =>
			[product.brand, product.family, product.product_id, product.category].some(
				(value) => value?.toLowerCase().includes(query),
			),
		);
	}, [products, search]);

	const visibleProducts = useMemo(
		() => filteredProducts.slice(0, visibleCount),
		[filteredProducts, visibleCount],
	);

	// Reset the visible count when the customer searches.
	useEffect(() => {
		setVisibleCount(PAGE_DISPLAY_SIZE);
	}, [search]);

	return (
		<div className="min-h-screen bg-zinc-50 text-zinc-900">
			{/* Hero section */}
			<section className="bg-zinc-950 px-4 py-16 text-white sm:py-20">
				<div className="mx-auto max-w-7xl">
					<div className="max-w-3xl">
						<span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300">
							Digital Product Marketplace
						</span>

						<h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
							Shop digital products with <span className="text-emerald-400">USDC.</span>
						</h1>

						<p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
							Explore gift cards, mobile top-ups, and other digital products with USDC payments.
						</p>

						<div className="mt-8 flex flex-wrap gap-3 text-sm">
							<span className="rounded-lg bg-white/10 px-4 py-2">USDC payments</span>

							<span className="rounded-lg bg-white/10 px-4 py-2">Digital products</span>

							<span className="rounded-lg bg-white/10 px-4 py-2">Live pricing before checkout</span>
						</div>
					</div>
				</div>
			</section>

			{/* Product catalog */}
			<main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
				<div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<h2 className="text-2xl font-bold">Browse products</h2>

						<p className="mt-1 text-sm text-zinc-500">United States products payable in USDC.</p>
					</div>

					<div className="text-sm font-medium text-zinc-600">
						{loading
							? "Loading products..."
							: `${visibleProducts.length} of ${filteredProducts.length} products displayed`}
					</div>
				</div>

				{/* Search and category filters */}
				<div className="mb-8 grid gap-4 md:grid-cols-[1fr_260px]">
					<input
						type="search"
						value={search}
						onChange={(event) => setSearch(event.target.value)}
						placeholder="Search all loaded products..."
						aria-label="Search products"
						className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
					/>

					<select
						value={category}
						onChange={(event) => setCategory(event.target.value)}
						aria-label="Filter by category"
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

				{/* Background loading status */}
				{!loading && !backgroundComplete && !error && (
					<div className="mb-6 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
						<span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-300 border-t-blue-700" />
						Loading the remaining catalog in the background. You can browse products while this continues.
					</div>
				)}

				{backgroundComplete && !loading && (
					<div className="mb-6 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-800">
						All {products.length} products have been loaded.
					</div>
				)}

				{/* Error message */}
				{error && (
					<div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
						{error}
					</div>
				)}

				{/* Loading skeletons */}
				{loading && (
					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
						{Array.from({ length: PAGE_DISPLAY_SIZE }).map((_, index) => (
							<div key={index} className="h-64 animate-pulse rounded-2xl border border-zinc-200 bg-white" />
						))}
					</div>
				)}

				{/* Empty state */}
				{!loading && !error && filteredProducts.length === 0 && (
					<div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
						<h3 className="text-lg font-semibold">No products found</h3>

						<p className="mt-2 text-sm text-zinc-500">Try another search or category.</p>

						<button
							type="button"
							onClick={() => {
								setSearch("");
								setCategory("all");
							}}
							className="mt-5 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700"
						>
							Clear filters
						</button>
					</div>
				)}

				{/* Product cards */}
				{!loading && visibleProducts.length > 0 && (
					<>
						<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
							{visibleProducts.map((product) => {
								const productSlug = getCryptoRefillsProductSlug(product);
								const productUrl = `/cryptorefills/product/${productSlug}`;

								return (
									<Link
										key={product.id}
										href={productUrl}
										aria-label={`View ${product.brand || product.family || "digital product"} details`}
										className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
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

											<h3 className="mt-4 line-clamp-1 text-lg font-bold transition group-hover:text-emerald-700">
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

												<span className="text-xs font-semibold text-emerald-700">USDC</span>
											</div>

											<div className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition group-hover:bg-emerald-600">
												View product details
												<span aria-hidden="true">→</span>
											</div>
										</div>
									</Link>
								);
							})}
						</div>

						{/* Infinite scroll sentinel */}
						<div
							ref={sentinelRef}
							className="min-h-24 flex items-center justify-center py-8"
							aria-live="polite"
						>
							{visibleCount < filteredProducts.length ? (
								<div className="flex items-center gap-3 text-sm text-zinc-500">
									<span className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-emerald-600" />
									Loading more products...
								</div>
							) : loadingMore ? (
								<p className="text-sm text-zinc-500">Fetching remaining products in the background...</p>
							) : backgroundComplete ? (
								<p className="text-sm text-zinc-500">You have reached the end of the catalog.</p>
							) : null}
						</div>
					</>
				)}
			</main>
		</div>
	);
}
