import { type NextRequest, NextResponse } from "next/server";
import { apiError, crRequest } from "@/lib/cryptorefills";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
	try {
		const params = request.nextUrl.searchParams;

		const country = (params.get("country") || "US").toUpperCase();
		const familyName = params.get("family_name");
		const coin = params.get("coin") || "USDC";
		const lang = params.get("lang") || "en";

		if (!/^[A-Z]{2}$/.test(country)) {
			return NextResponse.json({ error: "Invalid country code" }, { status: 400 });
		}

		if (!familyName || familyName.length > 100) {
			return NextResponse.json({ error: "family_name is required" }, { status: 400 });
		}

		const data = await crRequest<unknown>(`/v5/products/country/${encodeURIComponent(country)}`, request, {
			query: {
				family_name: familyName,
				coin,
				lang,
			},
		});

		return NextResponse.json(data);
	} catch (error) {
		return apiError(error);
	}
}
