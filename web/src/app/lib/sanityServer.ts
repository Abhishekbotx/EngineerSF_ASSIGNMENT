import {createClient} from '@sanity/client'

const projectId =process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'bqsvmj96'
const dataset = process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion =
  process.env.SANITY_API_VERSION || process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01'

export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  // token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
})

