import {defineArrayMember, defineType} from 'sanity'

export default defineType({
  name: 'blockContent',
  type: 'array',
  title: 'Content',
  of: [
    defineArrayMember({ type: 'block' }),
    defineArrayMember({
      type: 'image',
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }]
    })
  ]
})
