import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Returns & Refund Policy | AllTheCart",
	description:
		"Learn about AllTheCart's 7-day return request period, return shipping costs, refund eligibility, and cryptocurrency refund processing.",
};

export default function RefundPolicy() {
	return (
		<main className="mx-auto max-w-[900px] px-6 py-12 text-[#222]">
			<header className="mb-8">
				<h1 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl">Returns &amp; Refund Policy</h1>
				<p className="m-0 text-sm text-gray-500">Last updated: November 15, 2026</p>
			</header>

			<p className="mb-6 leading-7">
				Your satisfaction matters to us. This policy explains when you can request a return or refund for an
				order placed through AllTheCart.com. Please read it before making a purchase.
			</p>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">1. Return Request Period</h2>
				<p className="mb-3 leading-7">
					Return requests must be submitted within <strong>7 days of the delivery date</strong>. Requests
					submitted after this 7-day period may not be accepted, except where applicable law requires
					otherwise.
				</p>
				<p className="leading-7">
					Please contact our support team as soon as possible if there is a problem with your order. Include
					your order number and a clear description of the issue.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">2. When You May Request a Return or Refund</h2>
				<p>You may contact us to request a return or refund if:</p>
				<ul className="my-4 list-disc space-y-2 pl-6">
					<li>The item you received is damaged or defective.</li>
					<li>The item received is significantly different from its product description or photos.</li>
					<li>You received an incorrect item.</li>
					<li>
						You want to return an item and submit the request within 7 days of delivery, subject to review and
						the return arrangements confirmed by our support team.
					</li>
				</ul>
				<p className="leading-7">
					Each request is reviewed based on the order details and the circumstances of the issue. Contact us
					before sending an item back so we can provide the applicable return instructions.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">3. Return Shipping Costs</h2>
				<p className="mb-3 leading-7">
					<strong>Return shipping costs are normally paid by the buyer.</strong>
					The buyer is responsible for arranging and paying the cost of shipping the item back, unless our
					support team confirms that free return shipping is available for the buyer&apos;s shipping country.
				</p>
				<p className="mb-3 leading-7">
					Free return shipping may be available depending on the country from which the item is being returned
					and the available shipping arrangements. Please contact us before returning an item to confirm
					whether free return shipping applies to your order.
				</p>
				<p className="leading-7">
					Do not send a return to an address until our support team has provided or confirmed the return
					instructions.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">4. Items That May Not Qualify</h2>
				<p>A return or refund request may be declined where, for example:</p>
				<ul className="my-4 list-disc space-y-2 pl-6">
					<li>The request is submitted more than 7 days after delivery.</li>
					<li>
						The item matches the order and product description, but the request is based only on a change of
						mind.
					</li>
					<li>The issue is caused by use, handling, or damage after delivery.</li>
					<li>The request does not relate to the item or order purchased through AllTheCart.</li>
				</ul>
				<p className="leading-7">
					This section does not limit any rights you may have under applicable consumer protection laws.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">5. How to Request a Return or Refund</h2>
				<ol className="my-4 list-decimal space-y-3 pl-6">
					<li>
						<strong>Contact support:</strong> Contact us within 7 days of delivery and provide your order
						number.
					</li>
					<li>
						<strong>Explain the issue:</strong> Describe why you are requesting a return or refund.
					</li>
					<li>
						<strong>Provide evidence:</strong> If the item is damaged, defective, or incorrect, include clear
						photos or videos that show the issue.
					</li>
					<li>
						<strong>Wait for instructions:</strong> Our support team will review your request and tell you
						whether it is approved and how to proceed. Please do not ship the item back before receiving
						return instructions.
					</li>
				</ol>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">6. Review and Resolution</h2>
				<p className="mb-3 leading-7">
					We review return and refund requests based on the information provided, the order details, and the
					circumstances of the request. If a request is approved, we will explain the available resolution,
					which may include a return, refund, or another agreed solution.
				</p>
				<p className="leading-7">
					The outcome and any return arrangements will be communicated by our support team. A refund is not
					confirmed until the request has been reviewed and approved.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">7. Refund Processing</h2>
				<p className="mb-3 leading-7">
					If a refund is approved, our support team will communicate the refund method and any relevant
					processing details. Because AllTheCart accepts cryptocurrency payments, the handling of a
					cryptocurrency refund may depend on the payment method and transaction arrangements.
				</p>
				<p className="leading-7">
					Blockchain transactions may be subject to network fees, processing times, and exchange-rate changes.
					Cryptocurrency transfers may not be reversible once confirmed.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">8. Orders That Have Not Arrived</h2>
				<p className="leading-7">
					If your order has not arrived within the estimated delivery period shown for your order, contact our
					support team with your order number. We will review the available order and shipping information and
					advise you on the next steps.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">9. Contact Us</h2>
				<p className="mb-3 leading-7">
					For return or refund questions, contact us through the customer support contact information provided
					on AllTheCart.com. Include your order number so we can identify your purchase.
				</p>
				<p className="leading-7">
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
