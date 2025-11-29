import {defineLive} from 'next-sanity/live'
import {client} from './sanity'
import {token, apiVersion, projectId, dataset} from '../../../config/token'

export const {sanityFetch, SanityLive} = defineLive({
  client: client.withConfig({
    apiVersion,
    projectId,
    dataset,
    useCdn: false,
    token,
    perspective: 'previewDrafts',
  }),
  serverToken: token,
  browserToken:token
})