import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Frequently Asked Questions (FAQ) | AllTheCart",
	description:
		"Find answers about shopping on AllTheCart, supported cryptocurrency payments, orders, shipping, delivery, returns, refunds, and customer support.",
	alternates: {
		canonical: "https://allthecart.com/faq",
	},
	openGraph: {
		title: "Frequently Asked Questions | AllTheCart",
		description:
			"Answers to common questions about shopping with cryptocurrency on AllTheCart, including orders, payments, shipping, returns, and refunds.",
		url: "https://allthecart.com/faq",
		type: "website",
	},
};

const faqs = [
	{
		category: "About AllTheCart",
		questions: [
			{
				q: "What is AllTheCart?",
				a: "AllTheCart is an online marketplace where customers can browse physical products and place orders using the payment options presented at checkout. The website brings product discovery and cryptocurrency-based shopping together in one place.",
			},
			{
				q: "What can I buy on AllTheCart?",
				a: "AllTheCart lists products across the categories currently available on the website. Product selection and availability can change, so check the relevant product page for the latest description, options, and availability before ordering.",
			},
			{
				q: "Can I shop from outside the country where a product is listed?",
				a: "Shipping destinations vary by product and seller. Enter your delivery details during checkout to see the shipping options available for your location before completing your purchase.",
			},
		],
	},
	{
		category: "Cryptocurrency Payments",
		questions: [
			{
				q: "Which cryptocurrencies does AllTheCart accept?",
				a: "AllTheCart supports Bitcoin (BTC), Ethereum (ETH), Tether (USDT), and USD Coin (USDC), as presented on the website or during checkout. Available payment options may depend on the checkout flow.",
			},
			{
				q: "How do I pay for an order with cryptocurrency?",
				a: "Add the products you want to your cart and continue to checkout. Follow the payment instructions displayed there, including the required cryptocurrency, network, amount, and payment destination. Review all details carefully before sending a payment.",
			},
			{
				q: "Can I use the wrong cryptocurrency network when paying?",
				a: "You should only use the cryptocurrency and network specified in your checkout instructions. Sending funds through an unsupported network or to an incorrect destination can delay or prevent the payment from being credited, and recovery may not be possible.",
			},
			{
				q: "Are cryptocurrency payments reversible?",
				a: "Confirmed blockchain transactions are generally irreversible. Check the payment amount, currency, network, and destination carefully before confirming a transaction. Blockchain network fees and confirmation times may also apply.",
			},
			{
				q: "What should I do if my cryptocurrency payment is not showing?",
				a: "Check the transaction status and the payment instructions shown during checkout. If the payment does not appear as expected, contact AllTheCart customer support with your order details and, where available, the transaction ID. Do not send another payment unless the checkout instructions or support team tells you to.",
			},
		],
	},
	{
		category: "Orders and Products",
		questions: [
			{
				q: "How do I place an order on AllTheCart?",
				a: "Choose an available product, select any required options, add it to your cart, and proceed to checkout. Review your products, delivery information, shipping options, and order total before following the payment instructions.",
			},
			{
				q: "How can I check whether a product is available?",
				a: "Check the product page for its current availability and options. Product availability can change, and adding an item to your cart does not guarantee that it will remain available until checkout.",
			},
			{
				q: "Can I change or cancel an order after placing it?",
				a: "Contact customer support as soon as possible if you need to change or cancel an order. Whether a change or cancellation is possible depends on the order's processing and shipping status. Any approved refund is handled under the AllTheCart Refund Policy.",
			},
			{
				q: "Who prepares and ships my order?",
				a: "Products are fulfilled by the seller responsible for the relevant order. AllTheCart may share the order and delivery details needed with that seller and the relevant shipping provider to help complete delivery.",
			},
		],
	},
	{
		category: "Shipping and Delivery",
		questions: [
			{
				q: "Does AllTheCart offer international shipping?",
				a: "Shipping availability depends on the product, seller, and destination country. Available destinations and shipping choices are shown during checkout where supported.",
			},
			{
				q: "How long does delivery take?",
				a: "Estimated delivery times can vary by product, seller, destination, and shipping method. Review the estimate shown for your order during checkout. Delivery estimates are not guaranteed dates, and customs or carrier delays may occur.",
			},
			{
				q: "How much does shipping cost?",
				a: "Shipping charges depend on the product, delivery destination, and available shipping method. Any applicable shipping charge should be displayed during checkout before you complete your order.",
			},
			{
				q: "What if my order has not arrived?",
				a: "If your order has not arrived within the estimated delivery period, contact customer support with your order number. We can review the available order and shipping information and advise you on the next steps.",
			},
			{
				q: "Can customs duties or import taxes apply?",
				a: "Depending on the destination country's rules and the shipment, customs duties, import taxes, or other charges may apply. Check the applicable requirements for your country before ordering.",
			},
		],
	},
	{
		category: "Returns and Refunds",
		questions: [
			{
				q: "What is AllTheCart's return period?",
				a: "Return requests must be submitted within 7 days of the delivery date. Contact customer support within this period and provide your order number and the reason for the request. Applicable statutory consumer rights are not limited by this policy.",
			},
			{
				q: "Who pays for return shipping?",
				a: "Return shipping is normally paid by the buyer. Free return shipping may be available depending on the country from which the item is being returned and the available shipping arrangements. Contact support before sending an item back to confirm whether free return shipping applies.",
			},
			{
				q: "What if I receive a damaged, defective, or incorrect product?",
				a: "Contact customer support within 7 days of delivery. Include your order number, explain the issue, and provide clear photos or videos where possible. Our team will review the request and provide next steps.",
			},
			{
				q: "How do I request a refund?",
				a: "Contact customer support with your order number and details of the issue. Wait for the team to review your request and provide instructions before returning an item. Approved refunds are handled according to the Refund Policy and the payment method used.",
			},
			{
				q: "How long does a cryptocurrency refund take?",
				a: "Refund timing depends on the review and processing of the request, the payment arrangements, and blockchain network conditions. If a refund is approved, customer support will communicate the applicable method and processing details.",
			},
		],
	},
	{
		category: "Account, Privacy, and Support",
		questions: [
			{
				q: "What personal information does AllTheCart use for an order?",
				a: "Information needed to process an order may include your contact details, delivery address, order details, and payment transaction references. See the AllTheCart Privacy Policy for more information about how customer information may be used and shared.",
			},
			{
				q: "How can I contact AllTheCart?",
				a: "Use the customer support contact information provided on AllTheCart.com. When asking about an order, include your order number so the team can identify the purchase.",
			},
			{
				q: "Where can I read AllTheCart's policies?",
				a: "Please review the Privacy Policy, Terms & Conditions, and Returns & Refund Policy published on AllTheCart.com before placing an order.",
			},
		],
	},
];

function getCategoryId(category: string) {
	return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function FAQPage() {
	return (
		<main className="mx-auto max-w-[960px] px-6 py-12 text-[#222]">
			<header className="mb-9">
				<h1 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl">Frequently Asked Questions</h1>
				<p className="text-base leading-7 text-gray-600 sm:text-lg">
					Find answers to common questions about shopping on AllTheCart, cryptocurrency payments, orders,
					shipping, returns, and refunds.
				</p>
			</header>

			<nav aria-label="FAQ topics" className="mb-9 flex flex-wrap gap-2">
				{faqs.map((group) => (
					<a
						key={group.category}
						href={`#${getCategoryId(group.category)}`}
						className="rounded-full border border-neutral-300 px-3 py-2 text-sm text-neutral-700 transition-colors hover:border-neutral-900 hover:bg-neutral-100"
					>
						{group.category}
					</a>
				))}
			</nav>

			{faqs.map((group) => (
				<section key={group.category} id={getCategoryId(group.category)} className="mb-10 scroll-mt-24">
					<h2 className="mb-4 border-b border-neutral-200 pb-3 text-xl font-bold sm:text-2xl">
						{group.category}
					</h2>

					<div>
						{group.questions.map((item) => (
							<details key={item.q} className="group border-b border-neutral-200 py-4">
								<summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-neutral-800 marker:hidden">
									<span>{item.q}</span>
									<span
										aria-hidden="true"
										className="shrink-0 text-xl text-neutral-500 transition-transform group-open:rotate-45"
									>
										+
									</span>
								</summary>

								<div className="pt-3 leading-7 text-neutral-600">{item.a}</div>
							</details>
						))}
					</div>
				</section>
			))}

			<section className="mt-11 rounded-xl bg-neutral-50 p-6 sm:p-7">
				<h2 className="mb-3 text-xl font-bold">Still have questions?</h2>
				<p className="mb-4 leading-7 text-neutral-600">
					If you need help with a product, payment, order, shipment, return, or refund, contact AllTheCart
					through the customer support information provided on our website. Please include your order number
					when contacting us about a purchase.
				</p>
				<a
					href="https://allthecart.com/"
					className="font-semibold text-blue-600 underline underline-offset-4"
				>
					Visit AllTheCart.com
				</a>
			</section>

			<footer className="mt-10 border-t border-neutral-200 pt-5 text-sm text-neutral-500">
				© {new Date().getFullYear()} AllTheCart. All rights reserved.
			</footer>
		</main>
	);
}
