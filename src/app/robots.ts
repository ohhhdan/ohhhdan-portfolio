import type { MetadataRoute } from 'next';

// Crawling stays allowed so search engines can see the noindex header and drop pages already indexed.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  };
}
