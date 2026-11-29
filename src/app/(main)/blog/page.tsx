import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
	title: "AllTheCart Journal | Reviews, Guides & Comparisons",
	description:
		"Discover product reviews, shopping tips, buying guides and product comparisons to help you make smarter shopping decisions.",
	openGraph: {
		title: "AllTheCart Journal",
		description: "Product reviews, shopping guides and comparisons to help you shop smarter.",
		type: "website",
	},
};

function formatDate(date: string) {
	const parsed = new Date(date);

	if (Number.isNaN(parsed.getTime())) return date;

	return parsed.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

export default function BlogPage({ searchParams }: { searchParams?: { category?: string } }) {
	const categories = ["Reviews", "Tips and Guides", "Comparisons"];

	const selectedCategory = searchParams?.category;

	const filteredPosts = selectedCategory
		? blogPosts.filter((post) => post.category.toLowerCase() === selectedCategory.toLowerCase())
		: blogPosts;

	const featuredPost = filteredPosts[0];
	const latestPosts = filteredPosts.slice(1);

	return (
		<main className="min-h-screen bg-white text-neutral-900">
			{/* Introduction */}
			<section className="border-b border-neutral-200">
				<div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-24">
					<p className="text-xs font-bold uppercase tracking-[0.3em] text-neutral-500">
						THE ALLTHECART JOURNAL
					</p>

					<h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">
						Shop Smarter.
						<span className="block text-neutral-400">Choose Better.</span>
					</h1>

					<p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
						Discover honest product reviews, useful shopping tips, expert buying guides and detailed
						comparisons to help you make confident buying decisions.
					</p>

					<div className="mt-9 flex flex-wrap justify-center gap-3">
						<Link
							href="/blog"
							className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
								!selectedCategory
									? "border-neutral-900 bg-neutral-900 text-white"
									: "border-neutral-300 hover:border-neutral-900"
							}`}
						>
							All Articles
						</Link>

						{categories.map((category) => (
							<Link
								key={category}
								href={`/blog?category=${encodeURIComponent(category)}`}
								className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
									selectedCategory?.toLowerCase() === category.toLowerCase()
										? "border-neutral-900 bg-neutral-900 text-white"
										: "border-neutral-300 hover:border-neutral-900"
								}`}
							>
								{category}
							</Link>
						))}
					</div>
				</div>
			</section>

			{/* Featured Article */}
			{featuredPost && (
				<section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
					<div className="mb-8 flex items-center justify-between">
						<div>
							<p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
								EDITOR&apos;S PICK
							</p>
							<h2 className="mt-2 text-2xl font-bold sm:text-3xl">Featured Article</h2>
						</div>
						<span className="hidden text-sm text-neutral-400 sm:block">Handpicked for you</span>
					</div>

					<Link
						href={`/blog/${featuredPost.slug}`}
						className="group grid overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:shadow-xl md:grid-cols-2"
					>
						<div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 md:aspect-auto md:min-h-[420px]">
							<Image
								src={featuredPost.image}
								alt={featuredPost.title}
								fill
								priority
								sizes="(max-width: 768px) 100vw, 50vw"
								className="object-cover transition duration-700 group-hover:scale-105"
							/>
						</div>

						<div className="flex flex-col justify-center bg-black p-8 text-white sm:p-10 lg:p-14">
							<span className="bg-white/15 w-fit rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
								{featuredPost.category}
							</span>

							<h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
								{featuredPost.title}
							</h2>

							<p className="mt-5 line-clamp-4 text-base leading-8 text-neutral-600">
								{featuredPost.description}
							</p>

							<div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-neutral-300">
								<span className="font-semibold text-white">{featuredPost.author}</span>
								<span>•</span>
								<time dateTime={featuredPost.publishedAt}>{formatDate(featuredPost.publishedAt)}</time>
							</div>

							<span className="mt-9 inline-flex w-fit items-center gap-2 border-b border-white pb-1 text-sm font-bold text-white">
								Read Full Article →
							</span>
						</div>
					</Link>
				</section>
			)}

			{/* Latest Articles */}
			<section id="latest-articles" className="border-t border-neutral-200 bg-[#fafafa]">
				<div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
					<div className="mb-10 flex flex-wrap items-end justify-between gap-4">
						<div>
							<p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">FRESH INSIGHTS</p>
							<h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
								{selectedCategory ? selectedCategory : "Latest Articles"}
							</h2>
						</div>

						<p className="text-sm text-neutral-500">{filteredPosts.length} articles</p>
					</div>

					{filteredPosts.length === 0 ? (
						<div className="rounded-2xl border border-neutral-200 bg-white py-20 text-center">
							<h3 className="text-xl font-bold">No articles found</h3>
							<p className="mt-3 text-neutral-500">Try another category.</p>
							<Link
								href="/blog"
								className="mt-6 inline-block rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white"
							>
								View all articles
							</Link>
						</div>
					) : (
						<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
							{(selectedCategory ? filteredPosts : latestPosts).map((post) => (
								<article
									key={post.slug}
									className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
								>
									<Link href={`/blog/${post.slug}`} className="block">
										<div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
											<Image
												src={post.image}
												alt={post.title}
												fill
												sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
												className="object-cover transition duration-500 group-hover:scale-105"
											/>
										</div>

										<div className="p-6">
											<div className="flex items-center justify-between gap-3">
												<span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
													{post.category}
												</span>
												<time dateTime={post.publishedAt} className="text-xs text-neutral-400">
													{formatDate(post.publishedAt)}
												</time>
											</div>

											<h3 className="mt-4 text-xl font-bold leading-snug transition group-hover:text-neutral-500">
												{post.title}
											</h3>

											<p className="mt-3 line-clamp-3 text-sm leading-7 text-neutral-600">
												{post.description}
											</p>

											<div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-5">
												<span className="text-sm font-semibold">{post.author}</span>
												<span className="text-sm font-bold">Read More →</span>
											</div>
										</div>
									</Link>
								</article>
							))}
						</div>
					)}
				</div>
			</section>

			{/* Bottom CTA */}
			<section className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-20">
				<p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-400">ALLTHECART</p>
				<h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
					Make every shopping decision count.
				</h2>
				<p className="mx-auto mt-5 max-w-xl leading-7 text-neutral-600">
					Explore our shopping guides and discover products that match your needs.
				</p>
				<Link
					href="/products"
					className="mt-8 inline-flex rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-700"
				>
					Explore Products →
				</Link>
			</section>
		</main>
	);
}
