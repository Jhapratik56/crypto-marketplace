const admin = require("firebase-admin");
const fs = require("fs");

const SITE = "AllTheCart";

admin.initializeApp({
	credential: admin.credential.cert(require("./serviceAccount.json")),
});
const db = admin.firestore();

const slugify = (s) =>
	s
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)/g, "");
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");

(async () => {
	const items = JSON.parse(fs.readFileSync("./products.json", "utf8"));
	const usedSlugs = new Set();
	const batch = db.batch();

	for (const p of items) {
		let slug = slugify(p.name);
		if (usedSlugs.has(slug)) slug = `${slug}-${p.sku.toLowerCase()}`;
		usedSlugs.add(slug);

		const seoTitle = p.seoTitle || cut(`${p.name} | Buy Online | ${SITE}`, 60);
		const seoDescription = p.seoDescription || cut(p.description || `Buy ${p.name} online at ${SITE}.`, 160);
		const keywords =
			p.keywords ||
			[p.name.toLowerCase(), ...(p.tags || []), p.categoryId, `buy ${p.name.toLowerCase()} online`].filter(
				Boolean,
			);

		const now = Date.now();
		batch.set(
			db.collection("products").doc(p.sku), // doc ID = SKU, re-running updates instead of duplicating
			{
				sku: p.sku,
				name: p.name,
				slug,
				description: p.description || "",
				price: p.price,
				...(p.comparePrice ? { comparePrice: p.comparePrice } : {}),
				stock: p.stock ?? 0,
				categoryId: p.categoryId || "",
				brand: p.brand || SITE,
				tags: p.tags || [],
				images: p.images || [],
				seoTitle,
				seoDescription,
				keywords,
				status: "active",
				createdAt: now,
				updatedAt: now,
			},
			{ merge: true },
		);
		console.log("✔", p.sku, p.name);
	}

	await batch.commit(); // one write for up to 500 products
	console.log("Done");
	process.exit(0);
})();
