import "server-only";

import { adminDb } from "@/lib/firebase-admin";
import type { Product } from "@/types/product";

const productsCollection = adminDb.collection("products");

/**
 * Get all active products from Firestore.
 * Newest products appear first.
 */
export async function getProducts(): Promise<Product[]> {
	const snapshot = await productsCollection.where("status", "==", "active").get();

	const products: Product[] = snapshot.docs.map(
		(document) =>
			({
				...document.data(),
				id: document.id,
			}) as Product,
	);

	return products.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

/**
 * Get one active product by its slug.
 */
export async function getProductBySlug(slug: string): Promise<Product | null> {
	const snapshot = await productsCollection
		.where("slug", "==", slug)
		.where("status", "==", "active")
		.limit(1)
		.get();

	if (snapshot.empty) {
		return null;
	}

	const document = snapshot.docs[0];

	return {
		...document.data(),
		id: document.id,
	} as Product;
}
