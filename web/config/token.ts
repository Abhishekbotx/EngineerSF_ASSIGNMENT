const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'be3rky1p'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ||  'production'
const apiVersion =process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-11-28'

const token = process.env.SANITY_READ_TOKEN
// if (!token) {
//   throw new Error('Missing SANITY_READ_TOKEN')
// }

export {projectId, dataset, apiVersion, token}
