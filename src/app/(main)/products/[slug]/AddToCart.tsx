"use client";
import { useState } from "react";

type CartItem = {
	id: string;
	slug: string;
	name: string;
	price: number;
	image?: string;
	stock: number;
};

export function AddToCart({ item, disabled }: { item: CartItem; disabled?: boolean }) {
	const [pending, setPending] = useState(false);
	const [added, setAdded] = useState(false);
	const isButtonDisabled = disabled || pending;

	function add() {
		if (isButtonDisabled) return;
		setPending(true);

		const storedCart = localStorage.getItem("cart");
		const parsedCart = storedCart ? JSON.parse(storedCart) : [];
		const cart = (Array.isArray(parsedCart) ? parsedCart : []) as (CartItem & { qty: number })[];
		const existing = cart.find((c) => c.id === item.id);
		if (existing) existing.qty = Math.min(existing.qty + 1, item.stock);
		else cart.push({ ...item, qty: 1 });

		localStorage.setItem("cart", JSON.stringify(cart));
		window.dispatchEvent(new Event("cart-updated"));

		setPending(false);
		setAdded(true);
		setTimeout(() => setAdded(false), 1500);
	}

	return (
		<button
			type="button"
			onClick={add}
			aria-disabled={isButtonDisabled}
			aria-busy={pending}
			className="h-12 items-center rounded-md bg-neutral-900 px-6 py-3 text-base font-medium leading-6 text-white shadow hover:bg-neutral-800 aria-disabled:cursor-not-allowed aria-disabled:opacity-70 hover:aria-disabled:bg-neutral-700"
		>
			{pending ? (
				<div className="inline-flex items-center">
					<svg
						className="-ml-1 mr-3 h-5 w-5 animate-spin text-white"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
					>
						<circle
							className="opacity-25"
							cx="12"
							cy="12"
							r="10"
							stroke="currentColor"
							strokeWidth="4"
						></circle>
						<path
							className="opacity-75"
							fill="currentColor"
							d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
						></path>
					</svg>
					<span>Processing...</span>
				</div>
			) : (
				<span>{disabled ? "Out of stock" : added ? "Added ✓" : "Add to cart"}</span>
			)}
		</button>
	);
}
