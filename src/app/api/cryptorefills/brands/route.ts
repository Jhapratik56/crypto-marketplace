import { type NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
	try {
		const country = (request.nextUrl.searchParams.get("country") || "US").toUpperCase();

		if (!/^[A-Z]{2}$/.test(country)) {
			return NextResponse.json({ error: "Invalid country code" }, { status: 400 });
		}

		const snapshot = await adminDb
			.collection("cryptorefills_brands")
			.where("country_code", "==", country)
			.get();

		const brands = snapshot.docs.map((doc) => ({
			id: doc.id,
			...doc.data(),
		}));

		return NextResponse.json({
			country_code: country,
			count: brands.length,
			brands,
		});
	} catch (error) {
		console.error("CryptoRefills brands error:", error);

		return NextResponse.json({ error: "Unable to load brands" }, { status: 500 });
	}
}
