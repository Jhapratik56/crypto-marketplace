import "server-only";

import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase-admin";
import { crRequest } from "@/lib/cryptorefills";

type CryptoRefillsBrand = {
	country_code?: string;
	family?: string;
	brand_id?: string;
	brand?: string;
	logo_url?: string;
	category?: string;
	additional_categories?: string[];
	kind?: string;
	product_type?: string;
	is_out_of_stock?: boolean;
	[key: string]: unknown;
};

type CryptoRefillsProduct = {
	product_id?: string;
	coin?: string;
	payment_method?: string;
	is_dynamic?: boolean;
	range?: unknown;
	face_value?: unknown;
	benefits?: unknown;
	delivery_type?: string;
	[key: string]: unknown;
};

const db = adminDb;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function withRetry<T>(operation: () => Promise<T>): Promise<T> {
	let lastError: unknown;

	for (let attempt = 0; attempt < 5; attempt++) {
		try {
			return await operation();
		} catch (error) {
			lastError = error;

			const status =
				typeof error === "object" && error !== null && "status" in error ? Number(error.status) : 0;

			const retryable = status === 429 || status >= 500 || status === 0;

			if (!retryable || attempt === 4) {
				throw error;
			}

			await sleep(Math.min(1000 * 2 ** attempt, 15000));
		}
	}

	throw lastError;
}

function asRecords<T>(data: unknown): T[] {
	if (Array.isArray(data)) {
		return data as T[];
	}

	if (data && typeof data === "object") {
		const value = data as Record<string, unknown>;

		if (Array.isArray(value.products)) {
			return [data as T];
		}

		if (Array.isArray(value.data)) {
			return value.data as T[];
		}

		return [data as T];
	}

	return [];
}

function safeId(value: string): string {
	return value.replaceAll("/", "_");
}

export async function importCryptoRefillsCountry(request: Request, countryCode: string) {
	const country = countryCode.trim().toUpperCase();

	if (!/^[A-Z]{2}$/.test(country)) {
		throw new Error("Invalid country code");
	}

	const stateRef = db.collection("cryptorefills_import_state").doc(country);

	await stateRef.set(
		{
			countryCode: country,
			status: "running",
			startedAt: FieldValue.serverTimestamp(),
			coin: "USDC",
		},
		{ merge: true },
	);

	let brandsImported = 0;
	let productsImported = 0;
	let brandsSkipped = 0;

	try {
		const brandResponse = await withRetry(() =>
			crRequest<unknown>("/v2/brands", request, {
				query: { country_code: country },
			}),
		);

		const brands = asRecords<CryptoRefillsBrand>(brandResponse);

		for (const brand of brands) {
			if (!brand.brand_id || !brand.family) {
				continue;
			}

			const brandId = safeId(`${country}_${brand.brand_id}`);

			await db
				.collection("cryptorefills_brands")
				.doc(brandId)
				.set(
					{
						...brand,
						country_code: country,
						coin: "USDC",
						importedAt: FieldValue.serverTimestamp(),
					},
					{ merge: true },
				);

			brandsImported++;

			if (brand.is_out_of_stock === true) {
				brandsSkipped++;
				await sleep(200);
				continue;
			}

			const productResponse = await withRetry(() =>
				crRequest<unknown>(`/v5/products/country/${country}`, request, {
					query: {
						family_name: brand.family!,
						coin: "USDC",
						lang: "en",
					},
				}),
			);

			const productRecords = asRecords<Record<string, unknown>>(productResponse);

			for (const record of productRecords) {
				const recordProducts = Array.isArray(record.products)
					? (record.products as CryptoRefillsProduct[])
					: [];

				// Some responses return the product object directly.
				const products =
					recordProducts.length > 0
						? recordProducts
						: record.product_id
						? [record as CryptoRefillsProduct]
						: [];

				for (const product of products) {
					if (!product.product_id || product.coin !== "USDC") {
						continue;
					}

					const productId = safeId(`${country}_${brand.brand_id}_${product.product_id}`);

					await db
						.collection("cryptorefills_products")
						.doc(productId)
						.set(
							{
								country_code: country,
								brand_id: brand.brand_id,
								brand: brand.brand,
								family: brand.family,
								category: record.category ?? brand.category ?? null,
								kind: record.kind ?? brand.kind ?? null,
								logo_url: brand.logo_url ?? null,
								product_id: product.product_id,
								coin: "USDC",
								payment_method: product.payment_method ?? null,
								is_dynamic: product.is_dynamic ?? false,
								range: product.range ?? null,
								face_value: product.face_value ?? null,
								benefits: product.benefits ?? null,
								delivery_type: product.delivery_type ?? null,
								product_type: product.product_type ?? record.product_type ?? null,
								raw: {
									brand: brand,
									response: record,
									product: product,
								},
								importedAt: FieldValue.serverTimestamp(),
							},
							{ merge: true },
						);

					productsImported++;
				}
			}

			// Keep requests sequential to reduce API pressure.
			await sleep(300);
		}

		await stateRef.set(
			{
				countryCode: country,
				status: "completed",
				brandsImported,
				brandsSkipped,
				productsImported,
				completedAt: FieldValue.serverTimestamp(),
				coin: "USDC",
			},
			{ merge: true },
		);

		return {
			countryCode: country,
			status: "completed",
			brandsImported,
			brandsSkipped,
			productsImported,
		};
	} catch (error) {
		await stateRef.set(
			{
				status: "failed",
				brandsImported,
				brandsSkipped,
				productsImported,
				error: error instanceof Error ? error.message : "Unknown import error",
				failedAt: FieldValue.serverTimestamp(),
			},
			{ merge: true },
		);

		throw error;
	}
}
