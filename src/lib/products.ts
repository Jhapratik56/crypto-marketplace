// lib/products.ts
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

export async function createProduct(data: Omit<Product, "id" | "createdAt" | "updatedAt">) {
	const now = Date.now();
	const res = await addDoc(col, { ...data, createdAt: now, updatedAt: now });
	return res.id;
}

export async function updateProduct(id: string, data: Partial<Product>) {
	await updateDoc(doc(db, "products", id), { ...data, updatedAt: Date.now() });
}

export async function deleteProduct(id: string) {
	await deleteDoc(doc(db, "products", id));
}

export async function getProducts(): Promise<Product[]> {
	const snap = await getDocs(query(col, where("status", "==", "active")));
	const products = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Product);
	return products.sort((a, b) => b.createdAt - a.createdAt);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
	const snap = await getDocs(query(col, where("slug", "==", slug), limit(1)));
	return snap.empty ? null : ({ id: snap.docs[0].id, ...snap.docs[0].data() } as Product);
}
