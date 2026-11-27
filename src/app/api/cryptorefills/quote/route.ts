import { type NextRequest, NextResponse } from "next/server";
import { crRequest } from "@/lib/cryptorefills";

export async function GET(request: NextRequest) {
	const params = new URL(request.url).searchParams;

	const brandName = params.get("brand_name")?.trim();
	const countryCode = (params.get("country_code") || "US").toUpperCase();
	const faceValueRaw = params.get("face_value");
	const coin = (params.get("coin") || "USDC").trim().toUpperCase();

	if (!brandName || !faceValueRaw) {
		return NextResponse.json({ error: "brand_name and face_value are required" }, { status: 400 });
	}

	if (!/^[A-Z]{2}$/.test(countryCode)) {
		return NextResponse.json({ error: "country_code must be a two-letter country code" }, { status: 400 });
	}

	const faceValue = Number(faceValueRaw);

	if (!Number.isFinite(faceValue) || faceValue <= 0) {
		return NextResponse.json({ error: "face_value must be a positive number" }, { status: 400 });
	}

	try {
		const data = await crRequest<unknown>("/v4/products/price", request, {
			query: {
				brand_name: brandName,
				country_code: countryCode,
				face_value: String(faceValue),
				coin,
			},
		});

		return NextResponse.json(data);
	} catch (error) {
		console.error("CryptoRefills quote failed:", error);

		return NextResponse.json(
			{
				error: "Could not fetch product quote",
			},
			{ status: 502 },
		);
	}
}
