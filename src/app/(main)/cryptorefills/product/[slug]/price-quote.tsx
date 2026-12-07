"use client";

import { useState } from "react";

type Props = {
	brandName: string;
	countryCode: string;
	currency: string;
	min: number;
	max: number;
	step: number;
	defaultValue: number;
};

type Quote = {
	product_id: string;
	is_dynamic: boolean;
	coin_amount: string;
	original_coin_amount?: string;
	coin: string;
	payment_method?: string;
	delivery_type?: string;
	product_type?: string;
};

export function PriceQuote({ brandName, countryCode, currency, min, max, step, defaultValue }: Props) {
	const [faceValue, setFaceValue] = useState(String(defaultValue));
	const [quote, setQuote] = useState<Quote | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	async function getLivePrice() {
		const amount = Number(faceValue);

		if (!Number.isFinite(amount) || amount < min || amount > max) {
			setError(`Enter an amount between ${min} and ${max} ${currency}.`);
			setQuote(null);
			return;
		}

		if (step > 0 && Math.abs((amount - min) / step - Math.round((amount - min) / step)) > 0.000001) {
			setError(`Please use increments of ${step} ${currency}.`);
			setQuote(null);
			return;
		}

		setLoading(true);
		setError("");
		setQuote(null);

		try {
			const params = new URLSearchParams({
				brand_name: brandName,
				country_code: countryCode,
				face_value: String(amount),
				coin: "USDC",
			});

			const response = await fetch(`/api/cryptorefills/price?${params.toString()}`, {
				method: "GET",
				cache: "no-store",
			});

			const data = (await response.json()) as {
				error?: string;
				quote?: Quote;
			};

			if (!response.ok) {
				throw new Error(data.error || "Unable to retrieve the live price.");
			}

			const liveQuote = data.quote;

			if (
				!liveQuote ||
				liveQuote.coin !== "USDC" ||
				!liveQuote.coin_amount ||
				!Number.isFinite(Number(liveQuote.coin_amount))
			) {
				throw new Error("CryptoRefills returned an invalid price quote.");
			}

			setQuote(liveQuote);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to retrieve the live price. Please try again.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<section className="mt-7 rounded-2xl border border-zinc-200 bg-white p-5">
			<h2 className="text-lg font-bold">Get your live USDC price</h2>

			<p className="mt-1 text-sm text-zinc-500">
				Choose your gift card value to see the current CryptoRefills quote.
			</p>

			<label htmlFor="gift-card-value" className="mt-5 block text-sm font-semibold text-zinc-700">
				Gift card value ({currency})
			</label>

			<div className="mt-2 flex flex-col gap-3 sm:flex-row">
				<input
					id="gift-card-value"
					type="number"
					min={min}
					max={max}
					step={step > 0 ? step : "any"}
					value={faceValue}
					onChange={(event) => {
						setFaceValue(event.target.value);
						setQuote(null);
						setError("");
					}}
					className="min-w-0 flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-base outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
				/>

				<button
					type="button"
					onClick={getLivePrice}
					disabled={loading}
					className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
				>
					{loading ? "Getting price..." : "Get live price"}
				</button>
			</div>

			{error && (
				<p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
					{error}
				</p>
			)}

			{quote && (
				<div aria-live="polite" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
					<p className="text-sm font-medium text-emerald-800">
						Current price for {currency} {faceValue}
					</p>

					<p className="mt-2 text-3xl font-bold text-emerald-900">
						{quote.coin_amount} {quote.coin}
					</p>

					<p className="mt-2 text-xs text-emerald-800">
						Live quote from CryptoRefills. The price may change and must be refreshed before checkout.
					</p>

					{quote.payment_method && (
						<p className="mt-3 text-xs text-emerald-800">Payment method: {quote.payment_method}</p>
					)}
				</div>
			)}
		</section>
	);
}
