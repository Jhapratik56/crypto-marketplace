import { type NextRequest, NextResponse } from "next/server";
import { FieldPath, type Query } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PAGE_SIZE = 24;

export async function GET(request: NextRequest) {
	try {
		const params = request.nextUrl.searchParams;

		const country = (params.get("country") || "US").toUpperCase();
		const coin = (params.get("coin") || "USDC").toUpperCase();
		const category = params.get("category");
		const brandId = params.get("brand_id");
		const familyName = params.get("family_name");
		const cursor = params.get("cursor");

		if (!/^[A-Z]{2}$/.test(country)) {
			return NextResponse.json({ error: "Invalid country code" }, { status: 400 });
		}

		if (coin !== "USDC") {
			return NextResponse.json({ error: "Only USDC products are supported" }, { status: 400 });
		}

		let query: Query = adminDb
			.collection("cryptorefills_products")
			.where("country_code", "==", country)
			.where("coin", "==", "USDC");

		if (category) {
			query = query.where("category", "==", category);
		}

		if (brandId) {
			query = query.where("brand_id", "==", brandId);
		}

		if (familyName) {
			query = query.where("family", "==", familyName);
		}

		query = query.orderBy(FieldPath.documentId());

		if (cursor) {
			const cursorSnapshot = await adminDb.collection("cryptorefills_products").doc(cursor).get();

			if (!cursorSnapshot.exists) {
				return NextResponse.json({ error: "Invalid pagination cursor" }, { status: 400 });
			}

			query = query.startAfter(cursorSnapshot);
		}

		const snapshot = await query.limit(PAGE_SIZE + 1).get();

		const hasMore = snapshot.docs.length > PAGE_SIZE;
		const pageDocs = snapshot.docs.slice(0, PAGE_SIZE);

		const products = pageDocs.map((doc) => ({
			id: doc.id,
			...doc.data(),
		}));

		const nextCursor = hasMore && pageDocs.length > 0 ? pageDocs[pageDocs.length - 1].id : null;

		return NextResponse.json({
			country_code: country,
			coin: "USDC",
			count: products.length,
			pageSize: PAGE_SIZE,
			hasMore,
			nextCursor,
			products,
		});
	} catch (error) {
		console.error("CryptoRefills products error:", error);

		return NextResponse.json({ error: "Unable to load CryptoRefills products" }, { status: 500 });
	}
}
