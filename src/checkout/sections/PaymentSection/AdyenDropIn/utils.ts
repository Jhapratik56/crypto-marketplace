import type AdyenCheckout from "@adyen/adyen-web";
import type {
	AdyenCheckoutInstanceOnAdditionalDetails,
	AdyenCheckoutInstanceOnSubmit,
	AdyenCheckoutInstanceState,
	AdyenGatewayInitializePayload,
	ApplePayCallback,
	DropinElement,
} from "@/checkout/sections/PaymentSection/AdyenDropIn/types";

type CoreOptions = Parameters<typeof AdyenCheckout>[0];

interface CreateAdyenCheckoutConfigProps extends AdyenGatewayInitializePayload {
	onSubmit: AdyenCheckoutInstanceOnSubmit;
	onAdditionalDetails: AdyenCheckoutInstanceOnAdditionalDetails;
}

export const createAdyenCheckoutConfig = ({
	paymentMethodsResponse,
	clientKey,
	environment,
	onSubmit,
	onAdditionalDetails,
}: CreateAdyenCheckoutConfigProps): CoreOptions => ({
	paymentMethodsResponse: paymentMethodsResponse as unknown as CoreOptions["paymentMethodsResponse"],
	environment,
	clientKey,
	onSubmit,
	onAdditionalDetails: async (state, element) => {
		if (element) {
			await onAdditionalDetails(state as AdyenCheckoutInstanceState, element as DropinElement);
		}
	},
	locale: "en-US",
	analytics: {
		enabled: true,
	},
	paymentMethodsConfiguration: {
		card: {
			hasHolderName: true,
			holderNameRequired: true,
			billingAddressRequired: false,
		},
		applepay: {
			buttonType: "plain",
			buttonColor: "black",
			onPaymentMethodSelected: (
				resolve: ApplePayCallback,
				_reject: ApplePayCallback,
				event: ApplePayJS.ApplePayPaymentMethodSelectedEvent,
			) => {
				resolve(event.paymentMethod);
			},
			onShippingContactSelected: (
				resolve: ApplePayCallback,
				_reject: ApplePayCallback,
				event: ApplePayJS.ApplePayShippingContactSelectedEvent,
			) => {
				resolve(event.shippingContact);
			},
			onShippingMethodSelected: (
				resolve: ApplePayCallback,
				_reject: ApplePayCallback,
				event: ApplePayJS.ApplePayShippingMethodSelectedEvent,
			) => {
				resolve(event.shippingMethod);
			},
		},
	},
});
