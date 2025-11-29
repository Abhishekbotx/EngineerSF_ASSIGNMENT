import { defineLocations, PresentationPluginOptions } from 'sanity/presentation'

export const resolve: PresentationPluginOptions['resolve'] = {
  locations: {
    team: defineLocations({
      select: {
        name: 'name',
        order: 'order',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.name || 'Untitled Team Member',
            href: `/#team`, 
          },
          {
            title: 'Home - Team Section',
            href: '/',
          },
        ],
      }),
    }),

    testimonial: defineLocations({
      select: {
        name: 'name',
        title: 'title',
        order: 'order',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.name ? `${doc.name} - ${doc.title || ''}` : 'Untitled Testimonial',
            href: `/#testimonials`, 
          },
          {
            title: 'Home - Testimonials Section',
            href: '/',
          },
        ],
      }),
    }),

    writing: defineLocations({
      select: {
        title: 'title',
        url: 'url',
        order: 'order',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Untitled Writing',
            href: `/#writings`, 
          },
          {
            title: 'Home - Writings Section',
            href: '/',
          },
        ]
      }),
    }),


    page: defineLocations({
      select: {
        title: 'title',
        slug: 'slug.current',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Untitled',
            href: `/${doc?.slug}`,
          },
        ],
      }),
    }),
  },
}