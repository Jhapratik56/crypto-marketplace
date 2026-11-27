import { type NextRequest, NextResponse } from "next/server";
import { apiError, crRequest } from "@/lib/cryptorefills";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
	try {
		const input: unknown = await request.json();

		if (!input || typeof input !== "object" || Array.isArray(input)) {
			return NextResponse.json({ error: "Invalid checkout details" }, { status: 400 });
		}

		const { email, brandName, countryCode, denomination, coin, paymentVia, network, localizedDenomination } =
			input as Record<string, unknown>;

		if (
			typeof email !== "string" ||
			!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
			typeof brandName !== "string" ||
			!brandName.trim() ||
			typeof countryCode !== "string" ||
			!/^[A-Za-z]{2}$/.test(countryCode) ||
			typeof denomination !== "string" ||
			!denomination.trim() ||
			typeof coin !== "string" ||
			!/^[A-Za-z0-9_-]+$/.test(coin) ||
			typeof paymentVia !== "string" ||
			!paymentVia.trim() ||
			(network !== undefined && typeof network !== "string") ||
			(localizedDenomination !== undefined && typeof localizedDenomination !== "string")
		) {
			return NextResponse.json({ error: "Invalid checkout details" }, { status: 400 });
		}

		const delivery: Record<string, string> = {
			beneficiary_account: email.trim(),
			brand_name: brandName.trim(),
			country_code: countryCode.toUpperCase(),
			denomination: denomination.trim(),
		};

		if (typeof localizedDenomination === "string" && localizedDenomination.trim()) {
			delivery.localized_denomination = localizedDenomination.trim();
		}

		const payload = {
			email: email.trim(),
			payment: {
				type: "via",
				payment_via: paymentVia.trim(),
				coin: coin.toUpperCase(),
				...(typeof network === "string" && network.trim() ? { network: network.trim() } : {}),
			},
			deliveries: [delivery],
			lang: "en",
		};

		const result = await crRequest<unknown>("/v5/orders/validations", request, {
			method: "POST",
			body: payload,
		});

		return NextResponse.json(result);
	} catch (error) {
		return apiError(error);
	}
}
