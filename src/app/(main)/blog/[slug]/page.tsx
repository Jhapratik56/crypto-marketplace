import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { blogPosts, getBlogPost } from "@/lib/blog";

type Props = {
	params: { slug: string };
};

export function generateStaticParams() {
	return blogPosts.map((post) => ({
		slug: post.slug,
	}));
}

export function generateMetadata({ params }: Props): Metadata {
	const post = getBlogPost(params.slug);

	if (!post) {
		return {
			title: "Article Not Found | AllTheCart",
			robots: { index: false, follow: true },
		};
	}

	return {
		title: post.seoTitle,
		description: post.metaDescription,
		keywords: [post.focusKeyword, ...post.keywords],
		authors: [{ name: post.author }],
		openGraph: {
			title: post.seoTitle,
			description: post.metaDescription,
			type: "article",
			publishedTime: new Date(post.publishedAt).toISOString(),
			modifiedTime: new Date(post.updatedAt).toISOString(),
			authors: [post.author],
			images: [
				{
					url: post.image,
					alt: post.imageAlt,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: post.seoTitle,
			description: post.metaDescription,
			images: [post.image],
		},
	};
}

function formatDate(date: string) {
	return new Date(date).toLocaleDateString("en-US", {
		month: "long",
		day: "numeric",
		year: "numeric",
	});
}

export default function BlogPostPage({ params }: Props) {
	const post = getBlogPost(params.slug);

	if (post === undefined) {
		notFound();
	}

	const relatedPosts = post.relatedPosts
		.map((slug) => getBlogPost(slug))
		.filter((item) => item !== undefined);

	const articleUrl = `/blog/${post.slug}`;

	const articleSchema = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: post.title,
		description: post.metaDescription,
		image: post.image,
		datePublished: new Date(post.publishedAt).toISOString(),
		dateModified: new Date(post.updatedAt).toISOString(),
		author: {
			"@type": "Organization",
			name: post.author,
		},
		publisher: {
			"@type": "Organization",
			name: "AllTheCart",
		},
		mainEntityOfPage: {
			"@type": "WebPage",
			"@id": articleUrl,
		},
		keywords: [post.focusKeyword, ...post.keywords].join(", "),
	};

	const breadcrumbSchema = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Home",
				item: "/",
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "Blog",
				item: "/blog",
			},
			{
				"@type": "ListItem",
				position: 3,
				name: post.title,
				item: articleUrl,
			},
		],
	};

	return (
		<main className="min-h-screen bg-white text-neutral-900">
			{/* Structured data */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
				}}
			/>

			{/* Breadcrumb */}
			<div className="border-b border-neutral-200">
				<div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
					<nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
						<Link href="/" className="hover:text-black">
							Home
						</Link>
						<span>/</span>
						<Link href="/blog" className="hover:text-black">
							Blog
						</Link>
						<span>/</span>
						<span className="font-medium text-neutral-900">{post.title}</span>
					</nav>
				</div>
			</div>

			{/* Article heading */}
			<header className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
				<div className="mx-auto max-w-5xl">
					<div className="flex flex-wrap items-center gap-3">
						<span className="bg-black px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
							{post.category}
						</span>
						<span className="text-sm text-neutral-500">{post.readingTime} min read</span>
						<span className="text-neutral-300">·</span>
						<time dateTime={post.publishedAt} className="text-sm text-neutral-500">
							{formatDate(post.publishedAt)}
						</time>
					</div>

					<h1 className="mt-7 max-w-5xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
						{post.title}
					</h1>

					<p className="mt-7 max-w-3xl text-lg leading-8 text-neutral-600 sm:text-xl">{post.description}</p>

					<div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-neutral-200 pt-6">
						<div className="flex items-center gap-4">
							<div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
								AT
							</div>
							<div>
								<p className="text-sm font-bold">{post.author}</p>
								<p className="mt-1 text-xs text-neutral-500">{post.authorRole}</p>
							</div>
						</div>

						<div className="text-xs leading-6 text-neutral-500">
							<p>Published: {formatDate(post.publishedAt)}</p>
							<p>Updated: {formatDate(post.updatedAt)}</p>
						</div>
					</div>
				</div>
			</header>

			{/* Featured image */}
			<section className="mx-auto max-w-7xl px-4 sm:px-8">
				<div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-neutral-100 sm:rounded-2xl">
					<Image
						src={post.image}
						alt={post.imageAlt}
						fill
						priority
						sizes="(max-width: 768px) 100vw, 1280px"
						className="object-cover"
					/>
				</div>
			</section>

			{/* Article content */}
			<section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
				<div className="grid gap-12 lg:grid-cols-[250px_minmax(0,780px)] lg:justify-center lg:gap-16">
					{/* Table of contents */}
					<aside className="h-fit lg:sticky lg:top-24">
						<details className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 lg:hidden">
							<summary className="cursor-pointer text-sm font-bold">In this article</summary>
							<nav className="mt-4 space-y-3">
								{post.sections.map((section) => (
									<a
										key={section.id}
										href={`#${section.id}`}
										className="block text-sm text-neutral-600 hover:text-black"
									>
										{section.heading}
									</a>
								))}
								<a href="#conclusion" className="block text-sm text-neutral-600 hover:text-black">
									Conclusion
								</a>
							</nav>
						</details>

						<div className="hidden rounded-xl border border-neutral-200 bg-neutral-50 p-5 lg:block">
							<p className="mb-5 text-sm font-extrabold uppercase tracking-wider">In this article</p>
							<nav className="space-y-4">
								{post.sections.map((section) => (
									<a
										key={section.id}
										href={`#${section.id}`}
										className="block text-sm leading-6 text-neutral-600 transition hover:text-black"
									>
										{section.heading}
									</a>
								))}
								<a
									href="#conclusion"
									className="block text-sm font-semibold text-neutral-900 hover:underline"
								>
									Conclusion
								</a>
							</nav>
						</div>
					</aside>

					{/* Main article */}
					<article className="min-w-0">
						<p className="text-lg leading-8 text-neutral-700">{post.introduction}</p>

						{/* Key takeaways */}
						<div className="my-10 rounded-xl bg-black p-7 text-white sm:p-9">
							<h2 className="text-xl font-extrabold">Key Takeaways</h2>
							<ul className="mt-5 space-y-3">
								{post.keyTakeaways.map((item, index) => (
									<li key={index} className="flex gap-3 text-sm leading-7 text-neutral-200">
										<span className="font-bold text-white">✓</span>
										<span>{item}</span>
									</li>
								))}
							</ul>
						</div>

						{/* Article sections */}
						{post.sections.map((section) => (
							<section
								key={section.id}
								id={section.id}
								className="scroll-mt-28 border-b border-neutral-200 py-9 first:pt-2"
							>
								<h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
									{section.heading}
								</h2>

								<div className="mt-5 space-y-5 text-base leading-8 text-neutral-700">
									{section.paragraphs.map((paragraph, index) => (
										<p key={index}>{paragraph}</p>
									))}
								</div>

								{section.bullets && (
									<ul className="mt-6 list-disc space-y-3 pl-6 text-base leading-7 text-neutral-700 marker:text-black">
										{section.bullets.map((bullet, index) => (
											<li key={index}>{bullet}</li>
										))}
									</ul>
								)}

								{section.subheadings?.map((subheading, index) => (
									<div key={index} className="mt-8">
										<h3 className="text-xl font-bold">{subheading.heading}</h3>
										<div className="mt-4 space-y-4 text-base leading-8 text-neutral-700">
											{subheading.paragraphs.map((paragraph, paragraphIndex) => (
												<p key={paragraphIndex}>{paragraph}</p>
											))}
										</div>

										{subheading.bullets && (
											<ul className="mt-5 list-disc space-y-2 pl-6 text-neutral-700">
												{subheading.bullets.map((bullet, bulletIndex) => (
													<li key={bulletIndex}>{bullet}</li>
												))}
											</ul>
										)}
									</div>
								))}
							</section>
						))}

						{/* Comparison table */}
						{post.comparisonTable && (
							<section className="my-12">
								<h2 className="mb-6 text-2xl font-extrabold">{post.comparisonTable.title}</h2>
								<div className="overflow-x-auto rounded-xl border border-neutral-200">
									<table className="w-full min-w-[480px] border-collapse text-left text-sm">
										<thead className="bg-black text-white">
											<tr>
												{post.comparisonTable.columns.map((column, index) => (
													<th key={index} className="px-5 py-4 font-bold">
														{column}
													</th>
												))}
											</tr>
										</thead>
										<tbody>
											{post.comparisonTable.rows.map((row, rowIndex) => (
												<tr key={rowIndex} className="border-t border-neutral-200 even:bg-neutral-50">
													{row.map((cell, cellIndex) => (
														<td key={cellIndex} className="px-5 py-4 leading-6 text-neutral-700">
															{cell}
														</td>
													))}
												</tr>
											))}
										</tbody>
									</table>
								</div>
							</section>
						)}

						{/* Pros and cons */}
						{post.prosCons && (
							<section className="my-12 grid gap-5 sm:grid-cols-2">
								<div className="rounded-xl border border-neutral-200 p-6">
									<h2 className="text-lg font-extrabold">Advantages</h2>
									<ul className="mt-4 space-y-3 text-sm leading-7 text-neutral-700">
										{post.prosCons.pros.map((item, index) => (
											<li key={index}>✓ {item}</li>
										))}
									</ul>
								</div>
								<div className="rounded-xl border border-neutral-200 p-6">
									<h2 className="text-lg font-extrabold">Things to Consider</h2>
									<ul className="mt-4 space-y-3 text-sm leading-7 text-neutral-700">
										{post.prosCons.cons.map((item, index) => (
											<li key={index}>• {item}</li>
										))}
									</ul>
								</div>
							</section>
						)}

						{/* Quote */}
						{post.quote && (
							<blockquote className="my-12 border-l-4 border-black bg-neutral-50 px-6 py-7 text-xl font-semibold leading-8 text-neutral-800">
								“{post.quote}”
							</blockquote>
						)}

						{/* Conclusion */}
						<section id="conclusion" className="scroll-mt-28 py-10">
							<h2 className="text-2xl font-extrabold sm:text-3xl">Conclusion</h2>
							<p className="mt-5 text-base leading-8 text-neutral-700">{post.conclusion}</p>
						</section>

						{/* FAQs - All answers expanded by default */}
						{post.faqs.length > 0 && (
							<section className="border-t border-neutral-200 py-10">
								<h2 className="mb-6 text-2xl font-extrabold">Frequently Asked Questions</h2>

								<div className="divide-y divide-neutral-200">
									{post.faqs.map((faq, index) => (
										<div key={index} className="py-6 first:pt-0 last:pb-0">
											<h3 className="text-lg font-bold leading-7 text-neutral-900">{faq.question}</h3>

											<p className="mt-3 text-base leading-7 text-neutral-600">{faq.answer}</p>
										</div>
									))}
								</div>
							</section>
						)}

						{/* Author box */}
						<div className="my-10 rounded-xl bg-neutral-100 p-6 sm:p-8">
							<p className="text-xs font-bold uppercase tracking-widest text-neutral-500">Written by</p>
							<h2 className="mt-2 text-lg font-extrabold">{post.author}</h2>
							<p className="mt-2 text-sm text-neutral-600">{post.authorRole}</p>
						</div>
					</article>
				</div>
			</section>

			{/* Related articles */}
			{relatedPosts.length > 0 && (
				<section className="border-t border-neutral-200 bg-neutral-50 py-16">
					<div className="mx-auto max-w-7xl px-5 sm:px-8">
						<div className="mb-9 flex flex-wrap items-end justify-between gap-4">
							<div>
								<p className="text-xs font-bold uppercase tracking-widest text-neutral-500">Keep Reading</p>
								<h2 className="mt-2 text-3xl font-extrabold">Related Articles</h2>
							</div>
							<Link href="/blog" className="text-sm font-bold underline underline-offset-4">
								View all articles
							</Link>
						</div>

						<div className="grid gap-7 md:grid-cols-2">
							{relatedPosts
								.filter((related): related is NonNullable<typeof related> => related !== undefined)
								.map((related) => (
									<Link
										key={related.slug}
										href={`/blog/${related.slug}`}
										className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
									>
										<div className="relative aspect-[16/9] bg-neutral-100">
											<Image
												src={related.image}
												alt={related.imageAlt}
												fill
												sizes="(max-width: 768px) 100vw, 50vw"
												className="object-cover transition duration-500 group-hover:scale-105"
											/>
										</div>
										<div className="p-6">
											<span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
												{related.category}
											</span>
											<h3 className="mt-3 text-xl font-extrabold leading-snug group-hover:underline">
												{related.title}
											</h3>
											<p className="mt-3 line-clamp-3 text-sm leading-7 text-neutral-600">
												{related.description}
											</p>
										</div>
									</Link>
								))}
						</div>
					</div>
				</section>
			)}

			{/* Bottom CTA */}
			<section className="bg-black px-5 py-16 text-center text-white">
				<div className="mx-auto max-w-3xl">
					<h2 className="text-3xl font-extrabold sm:text-4xl">Shop Smarter with AllTheCart</h2>
					<p className="mx-auto mt-4 max-w-xl leading-7 text-neutral-300">
						Explore products, compare your options, and make confident shopping decisions.
					</p>
					<Link
						href="/products"
						className="mt-8 inline-flex rounded-md bg-white px-7 py-3 font-bold text-black transition hover:bg-neutral-200"
					>
						Explore Products
					</Link>
				</div>
			</section>
		</main>
	);
}
