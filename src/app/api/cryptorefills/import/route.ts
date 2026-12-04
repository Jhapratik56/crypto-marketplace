import { type NextRequest, NextResponse } from "next/server";
import { importCryptoRefillsCountry } from "@/lib/cryptorefills-importer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
	// This endpoint is deliberately unavailable in production.
	if (process.env.NODE_ENV !== "development") {
		return NextResponse.json({ error: "Not found" }, { status: 404 });
	}

	try {
		const body = (await request.json()) as { countryCode?: string };
		const countryCode = String(body.countryCode || "US");

		const result = await importCryptoRefillsCountry(request, countryCode);

		return NextResponse.json(result);
	} catch (error) {
		console.error("CryptoRefills import failed:", error);

		return NextResponse.json(
			{
				error: error instanceof Error ? error.message : "Import failed",
			},
			{ status: 500 },
		);
	}
}
