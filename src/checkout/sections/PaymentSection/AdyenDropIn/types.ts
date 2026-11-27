export const adyenGatewayId = "app.saleor.adyen";
export type AdyenGatewayId = typeof adyenGatewayId;

type AdyenResultCode = "Authorised" | "Error" | "Pending" | "PresentToShopper" | "Refused" | "Received";

export interface AdyenPaymentMethod {
	[type: string]: unknown;
}

export interface PaymentMethodsResponse {
	paymentMethods?: AdyenPaymentMethod[];
	[key: string]: unknown;
}

export interface PaymentResponse {
	resultCode?: string;
	refusalReason?: string;
	[key: string]: unknown;
}

export interface CardElementData {
	paymentMethod?: Record<string, unknown>;
	[key: string]: unknown;
}

export interface DropinElement {
	handleAction(action: unknown): void;
	setStatus(status: "success" | "error" | "ready" | "loading"): void;
}

export interface AdyenGatewayInitializePayload {
	paymentMethodsResponse: PaymentMethodsResponse;
	clientKey: string;
	environment: string;
}

export interface AdyenPaymentResponse extends Omit<PaymentResponse, "resultCode"> {
	resultCode: AdyenResultCode;
	refusalReason?: string;
}

export interface AdyenTransactionInitializeResponse {
	paymentResponse: AdyenPaymentResponse;
}

export interface AdyenTransactionProcessResponse {
	paymentDetailsResponse: AdyenPaymentResponse;
}

export type ApplePayCallback = <T>(value: T) => void;

export type AdyenCheckoutInstanceState = {
	isValid?: boolean;
	data: CardElementData & Record<string, unknown>;
};

export type AdyenCheckoutInstanceOnSubmit = (
	state: AdyenCheckoutInstanceState,
	component: DropinElement,
) => Promise<void> | void;

export type AdyenCheckoutInstanceOnAdditionalDetails = (
	state: AdyenCheckoutInstanceState,
	component: DropinElement,
) => Promise<void> | void;
