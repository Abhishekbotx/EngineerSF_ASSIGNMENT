import {createClient} from '@sanity/client'
import { projectId,dataset,apiVersion } from '../../../config/token'



export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  stega: { studioUrl: '/studio' },
})

