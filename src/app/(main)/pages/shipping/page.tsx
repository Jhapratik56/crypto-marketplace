import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Worldwide Shipping Policy | AllTheCart",
	description:
		"Learn about AllTheCart's worldwide shipping, order processing, delivery estimates, tracking, customs, and shipping support.",
};

export default function ShippingPolicy() {
	return (
		<main
			className="mx-auto max-w-[900px] px-6 py-12 text-[#222]"
			style={{
				fontFamily: "Arial, Helvetica, sans-serif",
				lineHeight: 1.7,
			}}
		>
			<header className="mb-8">
				<h1 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl">Worldwide Shipping Policy</h1>
				<p className="m-0 text-sm text-gray-500">Last updated: November 29, 2026</p>
			</header>

			<div className="mb-8 rounded-xl border border-neutral-200 bg-neutral-50 p-6">
				<h2 className="mb-2 text-xl font-bold">We Deliver Worldwide!</h2>
				<p className="mb-0">
					AllTheCart welcomes customers from around the world. We aim to make shopping accessible
					internationally by offering products from sellers who can ship to different countries and regions.
				</p>
			</div>

			<p>
				Thank you for shopping with AllTheCart. This Shipping Policy explains how orders are processed,
				shipped, and delivered when you purchase products through AllTheCart.com.
			</p>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">1. Worldwide Shipping</h2>
				<p>
					AllTheCart aims to serve customers worldwide. We offer international shopping opportunities through
					sellers located in different countries.
				</p>
				<p>
					Shipping availability depends on the product, seller, shipping provider, and destination country.
					Although we aim to support worldwide delivery, some products may not be available for shipment to
					certain destinations because of shipping restrictions, customs requirements, or local regulations.
				</p>
				<p>
					Please enter your complete delivery address during checkout to see whether shipping is available for
					your selected products.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">2. Order Processing</h2>
				<p>
					Once your order is submitted and the required payment is confirmed, the seller responsible for your
					product will begin processing the order.
				</p>
				<p>
					Processing times may vary depending on the product, seller, warehouse location, and order volume.
					Some products may require additional preparation before shipment.
				</p>
				<p>
					Orders are generally processed during the seller&apos;s normal business days. Weekends, public
					holidays, and unexpected circumstances may affect processing times.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">3. Shipping Methods and Delivery Times</h2>
				<p>
					Available shipping methods and estimated delivery times may differ depending on the seller, product,
					shipping destination, and delivery provider.
				</p>
				<p>
					Where available, shipping options, applicable charges, and estimated delivery times will be
					displayed during checkout or in the relevant product information.
				</p>
				<p>
					Delivery estimates are provided for guidance only and are not guaranteed delivery dates.
					International shipments may take longer because of customs inspections, transportation delays, or
					other circumstances outside our control.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">4. Shipping Costs</h2>
				<p>
					Shipping costs may vary depending on the product, seller, package size, shipping destination, and
					delivery method.
				</p>
				<p>
					Any applicable shipping charges will be displayed during checkout before you complete your purchase.
				</p>
				<p>Please review your order total and shipping information carefully before submitting your order.</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">5. International Customs, Duties, and Taxes</h2>
				<p>
					International shipments may be subject to customs inspections, import duties, taxes, or other
					charges imposed by the destination country.
				</p>
				<p>
					These charges are determined by local authorities and may vary depending on the destination and
					products being shipped. Customers should check their country&apos;s import requirements before
					placing an international order.
				</p>
				<p>
					Unless expressly stated otherwise during checkout, customs duties, import taxes, and similar
					destination charges are not included in the product price or shipping charge.
				</p>
				<p>
					Customs clearance procedures may also cause delivery delays that are outside the control of
					AllTheCart and the seller.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">6. Order Tracking</h2>
				<p>
					Where tracking is supported by the seller and shipping provider, tracking information may be
					provided after your order has been shipped.
				</p>
				<p>
					Tracking updates may take some time to appear after a shipping provider receives the package.
					International tracking availability may vary depending on the delivery service and destination
					country.
				</p>
				<p>
					If you have questions about your shipment, please contact our customer support team with your order
					details.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">7. Delivery Address</h2>
				<p>
					Customers are responsible for providing accurate and complete delivery information when placing an
					order.
				</p>
				<p>
					Please verify your name, street address, city, postal code, country, and contact information before
					completing checkout.
				</p>
				<p>
					Incorrect or incomplete addresses may result in delivery delays, failed delivery attempts, or
					returned shipments. Additional shipping charges may apply if a shipment needs to be redirected or
					sent again.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">8. Shipping Delays</h2>
				<p>
					Although we aim to provide a smooth delivery experience, delays may occasionally occur because of:
				</p>
				<ul className="my-4 list-disc space-y-2 pl-6">
					<li>Customs inspections and clearance procedures.</li>
					<li>Weather conditions and natural events.</li>
					<li>Public holidays and peak shopping seasons.</li>
					<li>Shipping provider or transportation disruptions.</li>
					<li>Incorrect or incomplete delivery information.</li>
					<li>Unexpected events outside the seller&apos;s or carrier&apos;s control.</li>
				</ul>
				<p>
					If your shipment is delayed, please check the available tracking information or contact our customer
					support team for assistance.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">9. Lost or Damaged Packages</h2>
				<p>
					If your order appears to be lost, arrives damaged, or has another delivery-related problem, please
					contact our customer support team with your order number and relevant details.
				</p>
				<p>
					Where possible, include photographs of damaged packaging or products to help us review your request.
				</p>
				<p>
					Each case will be reviewed in accordance with our applicable Refund and Return Policy and the
					relevant shipping provider&apos;s procedures.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">10. Returns and Refunds</h2>
				<p>
					If you need to return a product or request a refund because of a shipping or delivery issue, please
					refer to our Refund Policy.
				</p>
				<p>
					Return eligibility, return shipping arrangements, and refund processing may depend on the product,
					seller, payment method, and circumstances of the request.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="mb-3 text-xl font-bold">11. Contact Our Support Team</h2>
				<p>
					If you have questions about worldwide shipping, delivery estimates, tracking information, or an
					existing order, please contact us through the customer support information provided on our website.
				</p>
				<p>
					Please include your order number when contacting us about an existing shipment so we can assist you
					more efficiently.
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
