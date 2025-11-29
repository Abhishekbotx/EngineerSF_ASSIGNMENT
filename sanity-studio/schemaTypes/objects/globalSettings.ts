import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'globalSettings',
  title: 'Global Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'logo',
      type: 'image'
    }),
    defineField({
      name: 'googleAnalytics',
      title: 'Google Analytics Scripts',
      type: 'text',
      description: 'Paste your Google Analytics script here.',
    }),
    defineField({
      name: 'homePageSections',
      title: 'Homepage Builder',
      description: 'Manage which sections appear on the homepage and arrange them in the order you prefer.',
      type: 'array',
      of: [
        { type: 'dynamicSection' },
        { type: 'textBlock' },
      ],
    })
  ]
})
