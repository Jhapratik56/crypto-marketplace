"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { createProduct } from "@/lib/products";

const SITE = "AllTheCart";

type ProductStatus = "draft" | "active" | "archived";

const slugify = (s: string) =>
	s
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)/g, "");

const cut = (s: string, n: number) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");

const splitList = (s: string, sep: RegExp) =>
	s
		.split(sep)
		.map((x) => x.trim())
		.filter(Boolean);

export default function NewProduct() {
	const router = useRouter();

	const [ready, setReady] = useState(false);
	const [saving, setSaving] = useState(false);
	const [slugEdited, setSlugEdited] = useState(false);

	const [form, setForm] = useState({
		name: "",
		slug: "",
		sku: "",
		description: "",
		price: "",
		comparePrice: "",
		stock: "",
		categoryId: "",
		brand: "",
		tags: "",
		images: "",
		imageAlts: "",
		seoTitle: "",
		seoDescription: "",
		keywords: "",
		status: "active" as ProductStatus,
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
		(key: keyof typeof form) =>
		(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
			const value = e.target.value;

			setForm((prev) => ({
				...prev,
				[key]: value,
				...(key === "name" && !slugEdited ? { slug: slugify(value) } : {}),
			}));

			if (key === "slug") {
				setSlugEdited(true);
			}
		};

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();

		if (!ready || saving) return;

		const name = form.name.trim();
		const sku = form.sku.trim();
		const slug = slugify(form.slug || name);

		if (!name || !sku || !form.price || !slug) {
			alert("Please fill in name, SKU, slug and price.");
			return;
		}

		const price = Number(form.price);
		const comparePrice = form.comparePrice ? Number(form.comparePrice) : undefined;
		const stock = Number(form.stock) || 0;

		if (!Number.isFinite(price) || price < 0) {
			alert("Please enter a valid product price.");
			return;
		}

		if (comparePrice !== undefined && (!Number.isFinite(comparePrice) || comparePrice < 0)) {
			alert("Please enter a valid old price.");
			return;
		}

		if (!Number.isFinite(stock) || stock < 0) {
			alert("Please enter a valid stock quantity.");
			return;
		}

		const images = splitList(form.images, /[\n,]+/);
		const imageAlts = splitList(form.imageAlts, /\n/);

		if (imageAlts.length > images.length) {
			alert("Please provide no more alt texts than image URLs.");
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
				sku,
				name,
				slug,
				description,
				price,
				...(comparePrice !== undefined ? { comparePrice } : {}),
				stock,
				categoryId,
				brand: form.brand.trim() || SITE,
				tags,
				images,
				imageAlts,
				seoTitle: form.seoTitle.trim() || cut(`${name} | Buy Online | ${SITE}`, 60),
				seoDescription:
					form.seoDescription.trim() || cut(description || `Buy ${name} online at ${SITE}.`, 160),
				keywords,
				status: form.status,
			});

			alert(
				form.status === "active"
					? "Product uploaded and published successfully!"
					: form.status === "draft"
					? "Product saved as draft successfully!"
					: "Product archived successfully!",
			);

			router.push("/");
			router.refresh();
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
		<form onSubmit={onSubmit} className="mx-auto max-w-xl space-y-4 p-6">
			<h1 className="text-xl font-bold">Upload Product</h1>

			<div>
				<label className="mb-1 block text-sm font-medium">Product Name *</label>
				<input
					className="w-full rounded border p-2"
					placeholder="Samsung Galaxy S25"
					value={form.name}
					onChange={setField("name")}
					required
				/>
			</div>

			<div>
				<label className="mb-1 block text-sm font-medium">Product URL Slug *</label>
				<input
					className="w-full rounded border p-2"
					placeholder="samsung-galaxy-s25"
					value={form.slug}
					onChange={setField("slug")}
					required
				/>
				<p className="mt-1 text-xs text-gray-500">
					allthecart.com/products/{form.slug || "your-product-slug"}
				</p>
			</div>

			<div>
				<label className="mb-1 block text-sm font-medium">SKU *</label>
				<input
					className="w-full rounded border p-2"
					placeholder="ATC-000001"
					value={form.sku}
					onChange={setField("sku")}
					required
				/>
			</div>

			<div>
				<label className="mb-1 block text-sm font-medium">Product Description</label>
				<textarea
					className="w-full rounded border p-2"
					placeholder="Write your product description..."
					rows={4}
					value={form.description}
					onChange={setField("description")}
				/>
			</div>

			<div className="grid grid-cols-2 gap-3">
				<div>
					<label className="mb-1 block text-sm font-medium">Price *</label>
					<input
						className="w-full rounded border p-2"
						type="number"
						step="0.01"
						min="0"
						placeholder="Price"
						value={form.price}
						onChange={setField("price")}
						required
					/>
				</div>

				<div>
					<label className="mb-1 block text-sm font-medium">Old Price</label>
					<input
						className="w-full rounded border p-2"
						type="number"
						step="0.01"
						min="0"
						placeholder="Compare price"
						value={form.comparePrice}
						onChange={setField("comparePrice")}
					/>
				</div>

				<div>
					<label className="mb-1 block text-sm font-medium">Stock</label>
					<input
						className="w-full rounded border p-2"
						type="number"
						min="0"
						step="1"
						placeholder="Stock quantity"
						value={form.stock}
						onChange={setField("stock")}
					/>
				</div>

				<div>
					<label className="mb-1 block text-sm font-medium">Category</label>
					<input
						className="w-full rounded border p-2"
						placeholder="Category ID"
						value={form.categoryId}
						onChange={setField("categoryId")}
					/>
				</div>

				<div>
					<label className="mb-1 block text-sm font-medium">Brand</label>
					<input
						className="w-full rounded border p-2"
						placeholder="Brand"
						value={form.brand}
						onChange={setField("brand")}
					/>
				</div>

				<div>
					<label className="mb-1 block text-sm font-medium">Tags</label>
					<input
						className="w-full rounded border p-2"
						placeholder="Electronics, Mobile"
						value={form.tags}
						onChange={setField("tags")}
					/>
				</div>
			</div>

			<div>
				<label className="mb-1 block text-sm font-medium">Product Image URLs</label>
				<textarea
					className="w-full rounded border p-2"
					placeholder={
						"Enter one image URL per line\n/products/shirt1.jpg\nhttps://cdn.example.com/shirt2.jpg"
					}
					rows={4}
					value={form.images}
					onChange={setField("images")}
				/>
			</div>

			<div>
				<label className="mb-1 block text-sm font-medium">Image Alt Text</label>
				<textarea
					className="w-full rounded border p-2"
					placeholder={
						"Enter one alt text per line, matching the image order\nSamsung Galaxy S25 front view in silver\nSamsung Galaxy S25 rear camera close-up"
					}
					rows={4}
					value={form.imageAlts}
					onChange={setField("imageAlts")}
				/>
				<p className="mt-1 text-xs text-gray-500">
					Each alt text corresponds to the image in the same position. Leave an alt text blank if the image is
					decorative.
				</p>
			</div>

			<div>
				<label className="mb-1 block text-sm font-medium">Product Status</label>
				<select className="w-full rounded border p-2" value={form.status} onChange={setField("status")}>
					<option value="active">Active - Publish product</option>
					<option value="draft">Draft - Save without publishing</option>
					<option value="archived">Archived - Hide product</option>
				</select>
			</div>

			<details className="rounded border p-3">
				<summary className="cursor-pointer text-sm font-medium">SEO Settings (Optional)</summary>

				<div className="mt-3 space-y-3">
					<input
						className="w-full rounded border p-2"
						placeholder="SEO title (max 60 characters)"
						maxLength={60}
						value={form.seoTitle}
						onChange={setField("seoTitle")}
					/>

					<textarea
						className="w-full rounded border p-2"
						placeholder="SEO description (max 160 characters)"
						maxLength={160}
						rows={3}
						value={form.seoDescription}
						onChange={setField("seoDescription")}
					/>

					<input
						className="w-full rounded border p-2"
						placeholder="Keywords (comma separated)"
						value={form.keywords}
						onChange={setField("keywords")}
					/>
				</div>
			</details>

			<button
				type="submit"
				disabled={saving || !ready}
				className="w-full rounded bg-black px-4 py-3 font-medium text-white disabled:opacity-50"
			>
				{saving ? "Saving Product..." : "Upload Product"}
			</button>
		</form>
	);
}
