import "server-only";

import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

function requiredEnv(name: string): string {
	const value = process.env[name];

	if (!value) {
		throw new Error(`Missing environment variable: ${name}`);
	}

	return value;
}

function getPrivateKey(): string {
	return requiredEnv("FIREBASE_PRIVATE_KEY").replace(/\\n/g, "\n");
}

function createFirebaseAdminApp() {
	const existingApp = getApps()[0];

	if (existingApp) {
		return existingApp;
	}

	return initializeApp({
		credential: cert({
			projectId: requiredEnv("FIREBASE_PROJECT_ID"),
			clientEmail: requiredEnv("FIREBASE_CLIENT_EMAIL"),
			privateKey: getPrivateKey(),
		}),
	});
}

const app = createFirebaseAdminApp();

export const adminDb = getFirestore(app);
