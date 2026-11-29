import "server-only";

import { adminDb } from "@/lib/firebase-admin";
import type { Product } from "@/types/product";

const productsCollection = adminDb.collection("products");

export async function getProducts(): Promise<Product[]> {
	const snapshot = await productsCollection.where("status", "==", "active").get();

	const products = snapshot.docs.map(
		(document) =>
			({
				id: document.id,
				...document.data(),
			}) as Product,
	);

	return products.sort((a, b) => b.createdAt - a.createdAt);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
	const snapshot = await productsCollection.where("slug", "==", slug).limit(1).get();

	if (snapshot.empty) {
		return null;
	}

	const document = snapshot.docs[0];

	return {
		id: document.id,
		...document.data(),
	} as Product;
}
