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
		let body: { countryCode?: string; country?: string } = {};

		// Read JSON only when a request body is provided.
		const contentType = request.headers.get("content-type") || "";

		if (contentType.includes("application/json")) {
			const rawBody = await request.text();

			if (rawBody.trim()) {
				try {
					body = JSON.parse(rawBody) as {
						countryCode?: string;
						country?: string;
					};
				} catch {
					return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 });
				}
			}
		}

		const countryCode =
			body.countryCode || body.country || request.nextUrl.searchParams.get("country") || "US";

		const result = await importCryptoRefillsCountry(request, String(countryCode));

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
