import { crRequest, apiError } from "@/lib/cryptorefills";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
	try {
		const { searchParams } = new URL(request.url);

		const brandName = searchParams.get("brand_name")?.trim();
		const countryCode = searchParams.get("country_code")?.trim().toUpperCase();
		const faceValue = searchParams.get("face_value");
		const coin = searchParams.get("coin")?.trim().toUpperCase() || "USDC";

		if (!brandName || !countryCode || !faceValue) {
			return Response.json(
				{ error: "brand_name, country_code, and face_value are required" },
				{ status: 400 },
			);
		}

		if (!/^[A-Z]{2}$/.test(countryCode)) {
			return Response.json({ error: "Invalid country code" }, { status: 400 });
		}

		if (coin !== "USDC") {
			return Response.json({ error: "Only USDC pricing is currently supported" }, { status: 400 });
		}

		const amount = Number(faceValue);

		if (!Number.isFinite(amount) || amount <= 0 || amount > 100000) {
			return Response.json({ error: "Invalid face value" }, { status: 400 });
		}

		const quote = await crRequest<Record<string, unknown>>("/v4/products/price", request, {
			query: {
				brand_name: brandName,
				country_code: countryCode,
				face_value: String(amount),
				coin,
			},
		});

		return Response.json({
			brand_name: brandName,
			country_code: countryCode,
			face_value: amount,
			coin,
			quote,
		});
	} catch (error) {
		return apiError(error);
	}
}
