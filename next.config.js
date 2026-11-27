/** @type {import('next').NextConfig} */
const config = {
	images: {
		remotePatterns: [
			{
				hostname: "*",
			},
		],
	},
	experimental: {
		typedRoutes: false,
	},
	images: {
		remotePatterns: [
			{ protocol: "https", hostname: "firebasestorage.googleapis.com" },
			{ protocol: "https", hostname: "storage.googleapis.com" },
			{ protocol: "https", hostname: "store-lqr1inys.saleor.cloud" },
		],
	},
};

export default config;
