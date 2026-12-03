import {
	collection,
	addDoc,
	doc,
	getDocs,
	updateDoc,
	deleteDoc,
	query,
	where,
	limit,
} from "firebase/firestore";

import { db } from "./firebase";
import type { Product } from "@/types/product";

const col = collection(db, "products");

// Create a new product (admin only, enforced by Firestore rules)
export async function createProduct(data: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<string> {
	const now = Date.now();

	const res = await addDoc(col, {
		...data,
		createdAt: now,
		updatedAt: now,
	});

	return res.id;
}

// Update an existing product (admin only)
export async function updateProduct(id: string, data: Partial<Product>): Promise<void> {
	const { id: _id, createdAt: _createdAt, ...updateData } = data;

	await updateDoc(doc(db, "products", id), {
		...updateData,
		updatedAt: Date.now(),
	});
}

// Delete a product (admin only)
export async function deleteProduct(id: string): Promise<void> {
	await deleteDoc(doc(db, "products", id));
}

// Get all active products (public storefront)
export async function getProducts(): Promise<Product[]> {
	const snap = await getDocs(query(col, where("status", "==", "active")));

	const products = snap.docs.map((d) => ({ ...d.data(), id: d.id }) as Product);

	return products.sort((a, b) => b.createdAt - a.createdAt);
}

// Get an active product by slug (public storefront)
export async function getProductBySlug(slug: string): Promise<Product | null> {
	const snap = await getDocs(
		query(col, where("slug", "==", slug), where("status", "==", "active"), limit(1)),
	);

	if (snap.empty) {
		return null;
	}

	const productDoc = snap.docs[0];

	return {
		...productDoc.data(),
		id: productDoc.id,
	} as Product;
}
