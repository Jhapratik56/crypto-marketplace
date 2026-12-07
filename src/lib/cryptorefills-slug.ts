export function slugifyProductName(value: string): string {
	return value
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 90)
		.replace(/-+$/g, "");
}

export function getCryptoRefillsProductSlug(product: {
	id: string;
	brand?: string;
	family?: string;
	product_id?: string;
}): string {
	const name = product.brand || product.family || "digital-product";
	const readableSlug = slugifyProductName(name) || "digital-product";

	// The Firestore document ID makes the URL unique and stable.
	return `${readableSlug}--${product.id}`;
}

export function getProductDocumentIdFromSlug(slug: string): string | null {
	const separatorIndex = slug.lastIndexOf("--");

	if (separatorIndex < 1 || separatorIndex === slug.length - 2) {
		return null;
	}

	const documentId = slug.slice(separatorIndex + 2);

	// Imported document IDs are made from country, brand ID and product ID.
	if (!/^[A-Za-z0-9_-]+$/.test(documentId)) {
		return null;
	}

	return documentId;
}
