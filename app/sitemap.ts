import type { MetadataRoute } from 'next'

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://mzone.example'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString()
  const routes = ['', '/servicios', '/tips', '/contacto', '/zonas'].map((path) => ({
    url: `${SITE}${path || '/'}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.7,
  }))

  return routes
}
