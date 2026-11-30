import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Terms & Conditions | AllTheCart",
	description:
		"Read the Terms and Conditions governing the use of AllTheCart and its online shopping services.",
};

export default function TermsAndConditions() {
	return (
		<main
			className="mx-auto max-w-[900px] px-6 py-12 text-[#222]"
			style={{
				fontFamily: "Arial, Helvetica, sans-serif",
				lineHeight: 1.7,
			}}
		>
			<header className="mb-8">
				<h1 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl">Terms &amp; Conditions</h1>
				<p className="m-0 text-sm text-gray-500">Last updated: November 15, 2026</p>
			</header>

			<p>
				Welcome to AllTheCart.com (&quot;AllTheCart&quot;, &quot;we&quot;, &quot;us&quot;, or
				&quot;our&quot;). These Terms &amp; Conditions govern your access to and use of our website and
				shopping services. By visiting our website or placing an order, you agree to these terms. If you do
				not agree, please do not use the website.
			</p>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">1. About AllTheCart</h2>
				<p>
					AllTheCart is an online marketplace where customers can browse physical products offered by sellers,
					place orders, and pay using supported cryptocurrencies. Products are processed and shipped by the
					seller responsible for the relevant order.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">2. Eligibility and Use of the Website</h2>
				<p>
					You agree to use AllTheCart only for lawful purposes and in accordance with these terms. You must
					provide accurate and complete information when placing an order and must not misuse the website,
					interfere with its operation, or attempt to access it through unauthorized means.
				</p>
				<p>
					You are responsible for ensuring that your use of the website and cryptocurrency payments complies
					with the laws that apply to you.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">3. Products and Availability</h2>
				<p>
					AllTheCart displays products and product information supplied for shopping on the website. Product
					descriptions, images, options, and availability are provided to help you make a purchase decision.
				</p>
				<p>
					We aim to display product information accurately, but errors, omissions, or differences between
					product images and the delivered item may occasionally occur. Product availability may change, and
					displaying a product does not guarantee that it will remain available when you place an order.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">4. Prices and Orders</h2>
				<p>
					Product prices are displayed on the website. Applicable shipping charges, payment details, and other
					checkout information will be shown where relevant before you complete your order.
				</p>
				<p>
					Adding a product to your cart does not by itself complete a purchase. You are responsible for
					reviewing your cart, product selections, shipping details, and order total before submitting an
					order.
				</p>
				<p>
					We may need to correct pricing or listing errors, or decline or cancel an order where a product is
					unavailable or an error has affected the order. If a payment has already been made for an order that
					is cancelled, any applicable refund will be handled in accordance with our Refund Policy and the
					capabilities of the payment method used.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">5. Cryptocurrency Payments</h2>
				<p>
					AllTheCart supports cryptocurrency payment options displayed during checkout, including Bitcoin
					(BTC), Ethereum (ETH), Tether (USDT), and USD Coin (USDC).
				</p>
				<p>
					You are responsible for selecting the correct cryptocurrency and network, entering accurate payment
					details, and sending the required amount to the payment destination provided at checkout. Sending
					funds using an unsupported network, sending an incorrect amount, or entering an incorrect
					destination may result in delayed, failed, or unrecoverable payments.
				</p>
				<p>
					Cryptocurrency transactions may be subject to network fees, confirmation times, and exchange-rate
					changes. Blockchain transactions are generally public and may be irreversible once confirmed.
					AllTheCart does not control independent blockchain networks.
				</p>
				<p>
					An order can be processed after the payment has been received and confirmed as required by the
					checkout payment process.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">6. Order Processing and Seller Fulfillment</h2>
				<p>
					After an order is placed and the required payment is confirmed, the seller responsible for the
					product processes the order and arranges shipment. Relevant order and delivery information may be
					shared with that seller and with shipping providers as needed to fulfill the order.
				</p>
				<p>
					Processing times may vary by product and seller. Any estimated processing or delivery times shown on
					the website are estimates and are not guaranteed delivery dates.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">7. Shipping and Delivery</h2>
				<p>
					AllTheCart offers products from sellers around the world, and shipping destinations and delivery
					options may vary by product. Available shipping methods, charges, and estimated delivery times are
					shown during checkout or on the relevant shipping information page.
				</p>
				<p>
					You are responsible for providing a complete and accurate delivery address. Delays may occur because
					of shipping providers, customs procedures, destination-country requirements, weather, or other
					circumstances outside the control of AllTheCart or the seller.
				</p>
				<p>
					Any customs duties, import taxes, or other charges imposed by the destination country should be
					reviewed before ordering. Responsibility for such charges depends on the applicable checkout terms
					and local law.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">8. Returns, Refunds, and Cancellations</h2>
				<p>
					Returns, refunds, and cancellation requests are handled in accordance with the Refund Policy
					published on AllTheCart.com. Please review that policy before placing an order.
				</p>
				<p>
					If you have an issue with an order, contact customer support with your order details. Refund timing
					and the method used may depend on the original payment method, payment provider, and applicable
					transaction processes.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">9. Customer Information</h2>
				<p>
					You must provide accurate contact and shipping information when placing an order. Our collection and
					use of personal information is described in the Privacy Policy published on AllTheCart.com.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">10. Intellectual Property</h2>
				<p>
					Website content, including text, design elements, graphics, and other materials, may be protected by
					intellectual property laws. You may use the website for personal shopping purposes, but you may not
					copy, reproduce, distribute, or commercially exploit website content without appropriate permission,
					except where permitted by law.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">11. Third-Party Services and Links</h2>
				<p>
					The website may rely on or link to third-party services involved in payments, product fulfillment,
					shipping, or social media. Those services are operated independently and may be governed by their
					own terms and policies. AllTheCart does not control third-party services and is not responsible for
					their independent content or practices.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">12. Website Availability</h2>
				<p>
					We aim to keep AllTheCart available and functioning, but we do not guarantee uninterrupted or
					error-free access. Website features, products, and content may change, be suspended, or become
					unavailable from time to time.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">13. Limitation of Liability</h2>
				<p>
					To the extent permitted by applicable law, AllTheCart will not be liable for indirect, incidental,
					special, or consequential losses arising from your use of the website, delays or interruptions,
					third-party services, or cryptocurrency network issues.
				</p>
				<p>
					Nothing in these terms excludes or limits liability where doing so would be unlawful. Your statutory
					rights, where applicable, remain unaffected.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">14. Changes to These Terms</h2>
				<p>
					We may update these Terms &amp; Conditions from time to time to reflect changes to our website,
					services, or applicable requirements. Updated terms will be published on this page with a revised
					update date. Your continued use of the website after an update means you agree to the updated terms,
					to the extent permitted by applicable law.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">15. Contact Us</h2>
				<p>
					If you have questions about these Terms &amp; Conditions or an order placed through AllTheCart,
					please contact us through the customer support contact information provided on our website.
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
