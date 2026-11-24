import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  return [
    {
      source: '/',
      destination: '/admin',
      permanent: false,
    },
  ]
}
