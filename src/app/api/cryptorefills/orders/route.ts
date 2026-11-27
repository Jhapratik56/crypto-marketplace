import { type NextRequest, NextResponse } from "next/server";
import { crRequest } from "@/lib/cryptorefills";

type OrderRequest = {
	email: string;
	deliveries: unknown[];
	payment: unknown;
};

function isOrderRequest(value: unknown): value is OrderRequest {
	if (typeof value !== "object" || value === null) {
		return false;
	}

	const body = value as Record<string, unknown>;

	return (
		typeof body.email === "string" &&
		body.email.trim().length > 0 &&
		Array.isArray(body.deliveries) &&
		body.deliveries.length > 0 &&
		body.payment !== null &&
		body.payment !== undefined
	);
}

export async function POST(request: NextRequest) {
	try {
		const body: unknown = await request.json();

		if (!isOrderRequest(body)) {
			return NextResponse.json({ error: "Invalid order details" }, { status: 400 });
		}

		// TODO before launch:
		// Authenticate the customer.
		// Verify products and denominations against your database.
		// Validate recipients and payment selection.
		// Prevent duplicate order submissions.

		const data = await crRequest<unknown>("/v5/orders", request, {
			method: "POST",
			body,
		});

		// TODO: Save the provider order ID and payment status
		// to Firestore before showing payment instructions.

		return NextResponse.json(data);
	} catch (error: unknown) {
		console.error("CryptoRefills order error:", error);

		return NextResponse.json({ error: "Could not create order" }, { status: 502 });
	}
}
