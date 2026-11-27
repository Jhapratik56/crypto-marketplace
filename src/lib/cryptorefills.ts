import "server-only";

const BASE_URL = (process.env.CR_API_BASE_URL || "https://api.cryptorefills.com").replace(/\/+$/, "");

export class CryptoRefillsError extends Error {
	constructor(
		message: string,
		public status: number,
	) {
		super(message);
		this.name = "CryptoRefillsError";
	}
}

export async function crRequest<T>(
	path: string,
	request: Request,
	options: {
		method?: "GET" | "POST";
		query?: Record<string, string>;
		body?: unknown;
	} = {},
): Promise<T> {
	const partnerId = process.env.CR_APPLICATION;
	const version = process.env.CR_VERSION;

	if (!partnerId || !version) {
		throw new Error("CryptoRefills credentials are not configured");
	}

	const url = new URL(`${BASE_URL}${path}`);

	for (const [key, value] of Object.entries(options.query || {})) {
		url.searchParams.set(key, value);
	}

	// Forward the client IP from the hosting platform's proxy headers.
	const forwardedFor =
		request.headers.get("x-vercel-forwarded-for") ||
		request.headers.get("x-real-ip") ||
		request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

	const headers: Record<string, string> = {
		"X-Cr-Application": partnerId,
		"X-Cr-Version": version,
		"Content-Type": "application/json",
		Accept: "application/json",
		"User-Agent": request.headers.get("user-agent") || "AllTheCart/1.0",
	};

	if (forwardedFor) {
		headers["X-Forwarded-For"] = forwardedFor;
	}

	const response = await fetch(url, {
		method: options.method || "GET",
		headers,
		body: options.body === undefined ? undefined : JSON.stringify(options.body),
		cache: "no-store",
		signal: AbortSignal.timeout(20000),
	});

	const text = await response.text();

	let data: unknown;

	try {
		data = text ? JSON.parse(text) : {};
	} catch {
		data = { message: text };
	}

	if (!response.ok) {
		console.error("CryptoRefills request failed", {
			path,
			status: response.status,
			responseBody: data,
		});

		throw new CryptoRefillsError(`CryptoRefills request failed (${response.status})`, response.status);
	}

	return data as T;
}

export function apiError(error: unknown) {
	if (error instanceof CryptoRefillsError) {
		return Response.json(
			{ error: error.message },
			{
				status: error.status >= 400 && error.status < 600 ? error.status : 502,
			},
		);
	}

	console.error("Integration error:", error);

	return Response.json({ error: "The request could not be completed" }, { status: 500 });
}
