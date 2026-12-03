export interface Product {
	id?: string;
	sku: string;
	name: string;
	slug: string;
	description: string;
	price: number;
	comparePrice?: number;
	stock: number;
	categoryId: string;
	brand?: string;
	tags?: string[];
	images: string[];
	imageAlts?: string[];
	seoTitle: string; // max 60 chars
	seoDescription: string; // max 160 chars
	keywords: string[];
	status: "draft" | "active" | "archived";
	createdAt: number;
	updatedAt: number;
}
