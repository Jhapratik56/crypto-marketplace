import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Privacy Policy | AllTheCart",
	description:
		"Learn how AllTheCart collects, uses, and shares customer information when you browse or shop on our website.",
};

export default function PrivacyPolicy() {
	return (
		<main
			className="mx-auto max-w-[900px] px-6 py-12 text-[#222]"
			style={{
				fontFamily: "Arial, Helvetica, sans-serif",
				lineHeight: 1.7,
			}}
		>
			<header className="mb-8">
				<h1 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl">Privacy Policy</h1>
				<p className="m-0 text-sm text-gray-500">Last updated: November 15, 2026</p>
			</header>

			<p>
				AllTheCart (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your privacy. This Privacy
				Policy explains how information may be collected, used, and shared when you visit or shop on
				AllTheCart.com.
			</p>

			<p>
				AllTheCart is an online marketplace where customers can browse physical products, purchase items, and
				pay using supported cryptocurrencies. By using our website, you acknowledge this Privacy Policy.
			</p>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">1. Information We Collect</h2>
				<p>
					When you use AllTheCart, we may collect information needed to provide shopping and order services,
					including:
				</p>
				<ul className="my-4 list-disc space-y-2 pl-6">
					<li>
						<strong>Customer information:</strong> Name, email address, and other contact details you provide
						during checkout.
					</li>
					<li>
						<strong>Shipping information:</strong> Delivery address and other details needed to deliver
						purchased products.
					</li>
					<li>
						<strong>Order information:</strong> Products purchased, quantities, order details, and transaction
						status.
					</li>
					<li>
						<strong>Payment information:</strong> Cryptocurrency payment details or transaction references
						associated with your order.
					</li>
					<li>
						<strong>Customer support:</strong> Information and messages you provide when contacting us for
						assistance.
					</li>
				</ul>
				<p>
					The information collected depends on the details requested when you place an order or contact us.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">2. How We Use Your Information</h2>
				<p>We may use the information collected to:</p>
				<ul className="my-4 list-disc space-y-2 pl-6">
					<li>Process and manage customer orders.</li>
					<li>Facilitate cryptocurrency payments.</li>
					<li>Coordinate order processing and product delivery with sellers.</li>
					<li>Provide shipping and order-related updates.</li>
					<li>Respond to customer questions and support requests.</li>
					<li>Maintain and improve our website and shopping experience.</li>
					<li>Address order-related issues and fulfill applicable legal obligations.</li>
				</ul>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">3. Cryptocurrency Payments</h2>
				<p>
					AllTheCart supports cryptocurrency payments, including Bitcoin (BTC), Ethereum (ETH), Tether (USDT),
					and USD Coin (USDC), as presented on the website or during checkout.
				</p>
				<p>
					Payment transactions may be processed by a payment service available during checkout and may be
					recorded on the relevant blockchain network. Blockchain transactions can be publicly viewable and
					may not be reversible. AllTheCart does not control the operation of independent blockchain networks.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">4. Sharing of Information</h2>
				<p>
					We may share relevant customer information with third parties when necessary to provide our
					services, including:
				</p>
				<ul className="my-4 list-disc space-y-2 pl-6">
					<li>
						<strong>Product sellers:</strong> Relevant order and delivery information may be shared with
						sellers so they can process and ship purchased products.
					</li>
					<li>
						<strong>Shipping and delivery providers:</strong> Necessary shipping information may be shared to
						facilitate product delivery.
					</li>
					<li>
						<strong>Payment service providers:</strong> Relevant payment and transaction information may be
						processed to facilitate cryptocurrency payments.
					</li>
				</ul>
				<p>We share information as needed for the relevant service or transaction.</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">5. Order Processing and Shipping</h2>
				<p>
					AllTheCart offers physical products from sellers. When you place an order, relevant order and
					shipping information may be provided to the seller responsible for processing and shipping your
					product.
				</p>
				<p>Delivery options and estimated shipping times are presented before you complete checkout.</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">6. Data Retention</h2>
				<p>
					We retain customer and order information for as long as reasonably necessary to manage orders,
					facilitate delivery, provide customer support, and meet applicable legal obligations. Retention
					periods may vary depending on the type of information and the requirements associated with an order.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">7. Data Security</h2>
				<p>
					We take reasonable steps to protect information associated with our website and customer orders.
					However, no method of transmitting or storing information online can be guaranteed to be completely
					secure.
				</p>
				<p>
					Customers should take appropriate precautions when using cryptocurrency payment services and sharing
					personal information online.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">8. Your Privacy Rights</h2>
				<p>
					Depending on applicable laws, you may have the right to request access to personal information
					associated with you, request correction of inaccurate information, request deletion where
					applicable, or ask questions about how your information is used.
				</p>
				<p>
					Some information may need to be retained to fulfill outstanding orders or meet legal obligations. To
					make a privacy-related request, contact us using the customer support contact information provided
					on our website.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">9. Third-Party Services</h2>
				<p>
					AllTheCart may interact with third-party services involved in payment processing, product
					fulfillment, and shipping. These services may have their own privacy policies and practices. We
					encourage customers to review the privacy policies of relevant third-party services when using them.
				</p>
				<p>
					This policy does not describe or control the independent privacy practices of third-party services.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">10. Changes to This Privacy Policy</h2>
				<p>
					We may update this Privacy Policy from time to time to reflect changes to our website, services, or
					applicable requirements. Any updates will be published on this page with a revised update date. We
					encourage customers to review this page periodically.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">11. Contact Us</h2>
				<p>
					If you have questions, concerns, or requests regarding this Privacy Policy or the handling of your
					personal information, please contact us through the customer support contact information provided on
					AllTheCart.com.
				</p>
				<p>
					<strong>Website:</strong>{" "}
					<a href="https://allthecart.com/" className="text-blue-600 underline">
						https://allthecart.com/
					</a>
				</p>
			</section>

			<footer className="mt-10 border-t border-neutral-200 pt-5 text-sm text-neutral-500">
				© {new Date().getFullYear()} AllTheCart. All rights reserved.
			</footer>
		</main>
	);
}
