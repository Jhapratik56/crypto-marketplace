"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { createProduct } from "@/lib/products";

const SITE = "AllTheCart";

const slugify = (s: string) =>
	s
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)/g, "");

const cut = (s: string, n: number) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");

export default function NewProduct() {
	const router = useRouter();

	const [ready, setReady] = useState(false);
	const [saving, setSaving] = useState(false);

	const [form, setForm] = useState({
		name: "",
		sku: "",
		description: "",
		price: "",
		comparePrice: "",
		stock: "",
		categoryId: "",
		brand: "",
		tags: "",
		images: "",
		seoTitle: "",
		seoDescription: "",
		keywords: "",
	});

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (user) => {
			if (!user) {
				router.replace("/admin/login");
				return;
			}

			setReady(true);
		});

		return () => unsubscribe();
	}, [router]);

	const setField =
		(key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
			setForm((prev) => ({
				...prev,
				[key]: e.target.value,
			}));
		};

	const splitList = (s: string, sep: RegExp) =>
		s
			.split(sep)
			.map((x) => x.trim())
			.filter(Boolean);

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();

		if (!ready) return;

		const name = form.name.trim();

		if (!name || !form.sku.trim() || !form.price) {
			alert("Please fill in name, SKU and price.");
			return;
		}

		setSaving(true);

		try {
			const description = form.description.trim();
			const tags = splitList(form.tags, /,/);
			const categoryId = form.categoryId.trim();

			const keywords = form.keywords.trim()
				? splitList(form.keywords, /,/)
				: [name.toLowerCase(), ...tags, categoryId, `buy ${name.toLowerCase()} online`].filter(Boolean);

			await createProduct({
				sku: form.sku.trim(),
				name,
				slug: slugify(name),
				description,
				price: Number(form.price),
				...(form.comparePrice ? { comparePrice: Number(form.comparePrice) } : {}),
				stock: Number(form.stock) || 0,
				categoryId,
				brand: form.brand.trim() || SITE,
				tags,
				images: splitList(form.images, /[\n,]+/),
				seoTitle: form.seoTitle.trim() || cut(`${name} | Buy Online | ${SITE}`, 60),
				seoDescription:
					form.seoDescription.trim() || cut(description || `Buy ${name} online at ${SITE}.`, 160),
				keywords,
				status: "active",
			});

			alert("Product uploaded!");
			router.push("/");
		} catch (err: unknown) {
			const message = err instanceof Error ? err.message : "Unable to upload product";

			alert(`Error: ${message}`);
		} finally {
			setSaving(false);
		}
	}

	if (!ready) {
		return <p className="p-6">Checking login...</p>;
	}

	return (
		<form onSubmit={onSubmit} className="mx-auto max-w-xl space-y-3 p-6">
			<h1 className="text-xl font-bold">Upload product</h1>

			<input
				className="w-full border p-2"
				placeholder="Product name *"
				value={form.name}
				onChange={setField("name")}
				required
			/>

			<input
				className="w-full border p-2"
				placeholder="SKU * (ATC-000001)"
				value={form.sku}
				onChange={setField("sku")}
				required
			/>

			<textarea
				className="w-full border p-2"
				placeholder="Description"
				rows={4}
				value={form.description}
				onChange={setField("description")}
			/>

			<div className="grid grid-cols-2 gap-3">
				<input
					className="border p-2"
					type="number"
					step="0.01"
					min="0"
					placeholder="Price *"
					value={form.price}
					onChange={setField("price")}
					required
				/>

				<input
					className="border p-2"
					type="number"
					step="0.01"
					min="0"
					placeholder="Old price (optional)"
					value={form.comparePrice}
					onChange={setField("comparePrice")}
				/>

				<input
					className="border p-2"
					type="number"
					min="0"
					placeholder="Stock"
					value={form.stock}
					onChange={setField("stock")}
				/>

				<input
					className="border p-2"
					placeholder="Category"
					value={form.categoryId}
					onChange={setField("categoryId")}
				/>

				<input className="border p-2" placeholder="Brand" value={form.brand} onChange={setField("brand")} />

				<input
					className="border p-2"
					placeholder="Tags (comma separated)"
					value={form.tags}
					onChange={setField("tags")}
				/>
			</div>

			<textarea
				className="w-full border p-2"
				placeholder={"Image URLs, one per line\n/products/shirt1.jpg\nhttps://cdn.example.com/shirt2.jpg"}
				rows={4}
				value={form.images}
				onChange={setField("images")}
			/>

			<details className="rounded border p-3">
				<summary className="cursor-pointer text-sm font-medium">
					SEO (optional, auto-generated if empty)
				</summary>

				<div className="mt-3 space-y-3">
					<input
						className="w-full border p-2"
						placeholder="SEO title (max 60)"
						maxLength={60}
						value={form.seoTitle}
						onChange={setField("seoTitle")}
					/>

					<textarea
						className="w-full border p-2"
						placeholder="SEO description (max 160)"
						maxLength={160}
						rows={3}
						value={form.seoDescription}
						onChange={setField("seoDescription")}
					/>

					<input
						className="w-full border p-2"
						placeholder="Keywords (comma separated)"
						value={form.keywords}
						onChange={setField("keywords")}
					/>
				</div>
			</details>

			<button
				type="submit"
				disabled={saving || !ready}
				className="w-full bg-black px-4 py-2 text-white disabled:opacity-50"
			>
				{saving ? "Saving..." : "Upload product"}
			</button>
		</form>
	);
}
