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
	product_type?: string;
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

export async function importCryptoRefillsCountry(
	request: Request,
	countryCode: string,
	maxBrandsPerRun = 25,
) {
	const country = countryCode.trim().toUpperCase();

	if (!/^[A-Z]{2}$/.test(country)) {
		throw new Error("Invalid country code");
	}

	const limit = Math.min(100, Math.max(1, Math.floor(maxBrandsPerRun)));

	const stateRef = db.collection("cryptorefills_import_state").doc(country);

	const previousState = await stateRef.get();
	const previousData = previousState.data() ?? {};

	const completedBrandIds = new Set<string>(
		Array.isArray(previousData.completedBrandIds)
			? previousData.completedBrandIds.filter((value: unknown): value is string => typeof value === "string")
			: [],
	);

	await stateRef.set(
		{
			countryCode: country,
			coin: "USDC",
			status: "running",
			startedAt: FieldValue.serverTimestamp(),
			lastError: FieldValue.delete(),
			error: FieldValue.delete(),
			completedAt: FieldValue.delete(),
		},
		{ merge: true },
	);

	let productsWrittenThisRun = 0;
	let brandsProcessedThisRun = 0;
	let brandsSkippedThisRun = 0;

	try {
		const brandResponse = await withRetry(() =>
			crRequest<unknown>("/v2/brands", request, {
				query: {
					country_code: country,
				},
			}),
		);

		const response = brandResponse as {
			categories?: {
				category?: string;
				kind?: string;
				brands?: CryptoRefillsBrand[];
			}[];
		};

		const allBrands: CryptoRefillsBrand[] = (response.categories ?? []).flatMap((category) =>
			(category.brands ?? []).map((brand) => ({
				...brand,
				category: brand.category ?? category.category,
				kind: brand.kind ?? category.kind,
			})),
		);

		// Deduplicate brands by their Firestore document ID.
		const uniqueBrands = new Map<string, CryptoRefillsBrand>();

		for (const brand of allBrands) {
			if (!brand.brand_id || !brand.family) {
				continue;
			}

			const id = safeId(`${country}_${brand.brand_id}`);

			if (!uniqueBrands.has(id)) {
				uniqueBrands.set(id, brand);
			}
		}

		const totalBrands = uniqueBrands.size;

		// Remove obsolete checkpoint IDs.
		for (const id of completedBrandIds) {
			if (!uniqueBrands.has(id)) {
				completedBrandIds.delete(id);
			}
		}

		const pendingBrands = Array.from(uniqueBrands.entries())
			.filter(([id]) => !completedBrandIds.has(id))
			.slice(0, limit);

		console.log(
			`[CryptoRefills] ${country}: ${completedBrandIds.size}/${totalBrands} brands completed; processing ${pendingBrands.length}`,
		);

		for (const [brandDocumentId, brand] of pendingBrands) {
			// Save brand information.
			await db
				.collection("cryptorefills_brands")
				.doc(brandDocumentId)
				.set(
					{
						...brand,
						country_code: country,
						coin: "USDC",
						importedAt: FieldValue.serverTimestamp(),
					},
					{ merge: true },
				);

			if (brand.is_out_of_stock === true) {
				brandsSkippedThisRun++;
			} else {
				// Fetch USDC products for this brand.
				const productResponse = await withRetry(() =>
					crRequest<unknown>(`/v5/products/country/${country}`, request, {
						query: {
							family_name: brand.family!,
							coin: "USDC",
							lang: "en",
						},
					}),
				);

				const records = asRecords<Record<string, unknown>>(productResponse);

				for (const record of records) {
					const recordProducts = Array.isArray(record.products)
						? (record.products as CryptoRefillsProduct[])
						: [];

					const products =
						recordProducts.length > 0
							? recordProducts
							: record.product_id
							? [record as CryptoRefillsProduct]
							: [];

					for (const product of products) {
						if (!product.product_id || product.coin?.toUpperCase() !== "USDC") {
							continue;
						}

						const productDocumentId = safeId(`${country}_${brand.brand_id}_${product.product_id}`);

						await db
							.collection("cryptorefills_products")
							.doc(productDocumentId)
							.set(
								{
									country_code: country,
									brand_id: brand.brand_id,
									brand: brand.brand ?? null,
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
									product_type: product.product_type ?? record.product_type ?? brand.product_type ?? null,
									raw: {
										brand,
										response: record,
										product,
									},
									importedAt: FieldValue.serverTimestamp(),
								},
								{ merge: true },
							);

						productsWrittenThisRun++;
					}
				}
			}

			// Save checkpoint only after the brand is processed.
			await stateRef.update({
				completedBrandIds: FieldValue.arrayUnion(brandDocumentId),
				lastCompletedBrandId: brandDocumentId,
				lastProgressAt: FieldValue.serverTimestamp(),
			});

			completedBrandIds.add(brandDocumentId);
			brandsProcessedThisRun++;

			await sleep(300);
		}

		const remainingBrands = Math.max(0, totalBrands - completedBrandIds.size);

		const isComplete = remainingBrands === 0;

		const result = {
			countryCode: country,
			status: isComplete ? "completed" : "paused",
			totalBrands,
			brandsProcessed: completedBrandIds.size,
			brandsProcessedThisRun,
			brandsSkippedThisRun,
			remainingBrands,
			productsWrittenThisRun,
			coin: "USDC",
		};

		await stateRef.set(
			{
				...result,
				...(isComplete
					? {
							completedAt: FieldValue.serverTimestamp(),
					  }
					: {}),
				updatedAt: FieldValue.serverTimestamp(),
			},
			{ merge: true },
		);

		console.log("[CryptoRefills] Import batch result:", result);

		return result;
	} catch (error) {
		const message = error instanceof Error ? error.message : "Unknown import error";

		await stateRef.set(
			{
				status: "failed",
				brandsProcessed: completedBrandIds.size,
				lastError: message,
				error: message,
				failedAt: FieldValue.serverTimestamp(),
			},
			{ merge: true },
		);

		throw error;
	}
}
