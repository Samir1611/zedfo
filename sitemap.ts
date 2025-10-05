import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = process.env.NEXT_PUBLIC_BUCKET_URL!;

	const staticRoutes = [
		'/about-us',
		'/news-policy',
		'/privacy-policy',
		'/terms-and-conditions',
	];

	return [
		{
			url: `${baseUrl}`,
			lastModified: new Date(),
		},
		...staticRoutes.map((route) => ({
			url: `${baseUrl}${route}`,
			lastModified: new Date(),
		})),
	];
}
