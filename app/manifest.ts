import type { MetadataRoute } from 'next'
import { homeDescription, homeTitle } from '@/data/home'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: homeTitle,
    short_name: 'Beag Labs',
    description: homeDescription,
    start_url: '/',
    scope: '/',
    display: 'browser',
    background_color: '#fdeee1',
    theme_color: '#fdeee1',
    icons: [
      { src: '/web-app-manifest-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/web-app-manifest-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    ],
  }
}
