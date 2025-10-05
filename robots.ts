import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
	const baseUrl = process.env.NEXT_PUBLIC_BUCKET_URL!;

	return {
		rules: {
			userAgent: '*',
			allow: '/',
			disallow: ['/private/', '/admin/', '/api/', '/*.json', '/*.xml'],
		},
		sitemap: `${baseUrl}/sitemap.xml`,
		host: baseUrl,
	};
}
