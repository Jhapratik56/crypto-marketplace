import { type NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type CryptoRefillsProduct = {
	id: string;
	category?: unknown;
	brand?: unknown;
	brand_id?: unknown;
	family?: unknown;
	product_id?: unknown;
	[key: string]: unknown;
};

export async function GET(request: NextRequest) {
	try {
		const params = request.nextUrl.searchParams;

		const country = (params.get("country") || "US").toUpperCase();
		const coin = (params.get("coin") || "USDC").toUpperCase();
		const category = params.get("category");
		const brandId = params.get("brand_id");
		const familyName = params.get("family_name");
		const search = params.get("search")?.trim().toLowerCase();

		if (!/^[A-Z]{2}$/.test(country)) {
			return NextResponse.json({ error: "Invalid country code" }, { status: 400 });
		}

		if (coin !== "USDC") {
			return NextResponse.json({ error: "Only USDC products are supported" }, { status: 400 });
		}

		const snapshot = await adminDb
			.collection("cryptorefills_products")
			.where("country_code", "==", country)
			.where("coin", "==", "USDC")
			.get();

		let products: CryptoRefillsProduct[] = snapshot.docs.map((doc) => ({
			id: doc.id,
			...doc.data(),
		}));

		if (category) {
			products = products.filter(
				(product) =>
					String((product ).category || "").toLowerCase() === category.toLowerCase(),
			);
		}

		if (brandId) {
			products = products.filter((product) => (product ).brand_id === brandId);
		}

		if (familyName) {
			products = products.filter(
				(product) => String(product.family || "").toLowerCase() === familyName.toLowerCase(),
			);
		}

		if (search) {
			products = products.filter((product) => {
				const brand = String(product.brand || "").toLowerCase();
				const family = String((product as { family?: unknown }).family || "").toLowerCase();
				const productId = String((product as { product_id?: unknown }).product_id || "").toLowerCase();

				return brand.includes(search) || family.includes(search) || productId.includes(search);
			});
		}

		return NextResponse.json({
			country_code: country,
			coin: "USDC",
			count: products.length,
			products,
		});
	} catch (error) {
		console.error("CryptoRefills products error:", error);

		return NextResponse.json({ error: "Unable to load CryptoRefills products" }, { status: 500 });
	}
}
