import AdyenCheckout from "@adyen/adyen-web";
import type { CreateCheckoutSessionResponse } from "@adyen/api-library/lib/src/typings/checkout/createCheckoutSessionResponse";
import { PaymentResponse as AdyenApiPaymentResponse } from "@adyen/api-library/lib/src/typings/checkout/paymentResponse";
import type { AdyenPaymentResponse, DropinElement } from "./types";
import { replaceUrl } from "@/checkout/lib/utils/url";

export type AdyenDropInCreateSessionResponse = {
	session: CreateCheckoutSessionResponse;
	clientKey?: string;
};

export type PostAdyenDropInPaymentsDetailsResponse = {
	payment: AdyenPaymentResponse;
	orderId: string;
};

export type PostAdyenDropInPaymentsResponse = {
	payment: AdyenPaymentResponse;
	orderId: string;
};

type ApplePayCallback = <T>(value: T) => void;

export function createAdyenCheckoutInstance(
	adyenSessionResponse: AdyenDropInCreateSessionResponse,
	{
		onSubmit,
		onAdditionalDetails,
	}: {
		onSubmit: (state: unknown, component: DropinElement) => Promise<void> | void;
		onAdditionalDetails: (state: unknown, component: DropinElement) => Promise<void> | void;
	},
) {
	return AdyenCheckout({
		locale: "en-US",
		environment: "test",
		clientKey: adyenSessionResponse.clientKey ?? "",
		session: {
			id: adyenSessionResponse.session.id,
			sessionData: adyenSessionResponse.session.sessionData,
		},
		onPaymentCompleted: (result: unknown, component: unknown) => {
			console.info(result, component);
		},
		onError: (error: Error, component: unknown) => {
			console.error(error.name, error.message, error.stack, component);
		},
		onSubmit,
		onAdditionalDetails: async (state: unknown, component: unknown) => {
			if (component) {
				await onAdditionalDetails(state, component as DropinElement);
			}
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
		analytics: {
			enabled: false,
		},
	});
}

export function handlePaymentResult(
	saleorApiUrl: string,
	result: PostAdyenDropInPaymentsResponse | PostAdyenDropInPaymentsDetailsResponse,
	component: DropinElement,
) {
	switch (result.payment.resultCode as string) {
		case AdyenApiPaymentResponse.ResultCodeEnum.AuthenticationFinished:
		case AdyenApiPaymentResponse.ResultCodeEnum.Cancelled:
		case AdyenApiPaymentResponse.ResultCodeEnum.ChallengeShopper:
		case AdyenApiPaymentResponse.ResultCodeEnum.Error:
		case AdyenApiPaymentResponse.ResultCodeEnum.IdentifyShopper:
		case AdyenApiPaymentResponse.ResultCodeEnum.Pending:
		case AdyenApiPaymentResponse.ResultCodeEnum.PresentToShopper:
		case AdyenApiPaymentResponse.ResultCodeEnum.Received:
		case AdyenApiPaymentResponse.ResultCodeEnum.RedirectShopper:
		case AdyenApiPaymentResponse.ResultCodeEnum.Refused: {
			console.error(result);
			component.setStatus("error");
			return;
		}

		case AdyenApiPaymentResponse.ResultCodeEnum.Authorised:
		case AdyenApiPaymentResponse.ResultCodeEnum.Success: {
			component.setStatus("success");

			const domain = new URL(saleorApiUrl).hostname;
			const newUrl = replaceUrl({
				query: {
					checkout: undefined,
					order: result.orderId,
					saleorApiUrl,
					domain,
				},
			});

			window.location.href = newUrl;
			return;
		}
	}
}
