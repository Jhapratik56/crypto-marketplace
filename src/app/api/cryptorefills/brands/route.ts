import { type NextRequest, NextResponse } from "next/server";
import { apiError, crRequest } from "@/lib/cryptorefills";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
	try {
		const country = (request.nextUrl.searchParams.get("country") || "US").toUpperCase();

		if (!/^[A-Z]{2}$/.test(country)) {
			return NextResponse.json({ error: "Invalid country code" }, { status: 400 });
		}

		const data = await crRequest<unknown>("/v2/brands", request, { query: { country_code: country } });

		return NextResponse.json(data);
	} catch (error) {
		return apiError(error);
	}
}
