/** @type {import('next').NextConfig} */
const config = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "firebasestorage.googleapis.com",
			},
			{
				protocol: "https",
				hostname: "storage.googleapis.com",
			},
			{
				protocol: "https",
				hostname: "store-lqr1inys.saleor.cloud",
			},
			{
				protocol: "https",
				hostname: "ae-pic-a1.aliexpress-media.com",
			},
		],
	},
	experimental: {
		typedRoutes: false,
	},
};

export default config;
