import type { MetadataRoute } from 'next'

export const dynamic = 'force-static' // important for static build

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '*',        // a string here, not array
        disallow: '/assistance/',
      },
    ],
    sitemap: 'https://synergy-access.com/sitemap.xml', // fixed double slash
  }
}
