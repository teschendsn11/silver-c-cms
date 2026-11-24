import { PayloadRequest, CollectionSlug } from 'payload'

const collectionPrefixMap: Partial<Record<CollectionSlug, string>> = {
  posts: '/news',
  pages: '',
}

type Props = {
  collection: keyof typeof collectionPrefixMap
  slug?: string | null
  req?: PayloadRequest
}

export type PreviewSearchParams = {
  path: string
  previewSecret: string
}

export const generatePreviewPath = ({ collection, slug }: Props) => {
  if (slug === undefined || slug === null) {
    return null
  }

  const encodedSlug = encodeURIComponent(slug)
  const prefix = collectionPrefixMap[collection] ?? ''
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000'

  return `${frontendUrl}${prefix}/${encodedSlug}`
}
