import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Contact Us | AllTheCart",
	description: "Get in touch with AllTheCart for shopping support, order enquiries, and general questions.",
};

export default function ContactPage() {
	return (
		<main className="min-h-screen bg-white px-5 py-16">
			<div className="mx-auto max-w-3xl">
				<div className="text-center">
					<p className="text-sm font-bold uppercase tracking-widest text-neutral-500">AllTheCart Support</p>

					<h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Contact Us</h1>

					<p className="mt-5 text-lg leading-8 text-neutral-600">
						Have a question or need help? We would love to hear from you. Send us a message and our team will
						get back to you.
					</p>
				</div>

				<div className="mt-12 rounded-2xl border border-neutral-200 p-7 sm:p-10">
					<h2 className="text-xl font-bold">Get in touch</h2>

					<div className="mt-7 space-y-6">
						<div>
							<p className="text-sm font-semibold text-neutral-500">Email</p>
							<a
								href="mailto:support@allthecart.com"
								className="mt-2 inline-block font-semibold text-black underline underline-offset-4"
							>
								admin@allthecart.com
							</a>
						</div>

						<div>
							<p className="text-sm font-semibold text-neutral-500">Customer Support</p>
							<p className="mt-2 leading-7 text-neutral-700">
								For order enquiries, payment questions, returns, or general assistance, contact our support
								team by email.
							</p>
						</div>
					</div>

					<a
						href="mailto:support@allthecart.com?subject=AllTheCart%20Support%20Enquiry"
						className="mt-9 inline-flex rounded-lg bg-black px-7 py-3 font-semibold text-white transition hover:bg-neutral-800"
					>
						Email Us
					</a>
				</div>
			</div>
		</main>
	);
}
