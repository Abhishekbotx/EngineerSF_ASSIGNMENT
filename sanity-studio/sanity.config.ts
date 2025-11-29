import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {presentationTool} from 'sanity/presentation'
import {resolve} from './presentation/resolve'
const projectId =process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'be3rky1p'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'


const previewUrlOrigin =
  process.env.SANITY_PREVIEW_URL ||
  process.env.NEXT_PUBLIC_SANITY_PREVIEW_URL ||
  'http://localhost:3000'

export default defineConfig({
  name: 'default',
  title: '',

  projectId,
  dataset,

  plugins: [
    structureTool(),
    visionTool(),
    presentationTool({
      previewUrl: {
        origin: previewUrlOrigin,
        draftMode: {
          enable: '/api/draft-mode/enable',
        },
      },
      resolve,
    }),
  ],

  schema: {
    types: schemaTypes,
  },
})
