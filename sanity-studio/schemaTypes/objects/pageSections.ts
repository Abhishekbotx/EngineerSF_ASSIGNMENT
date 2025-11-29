import { defineType, defineField } from "sanity";

export const dynamicSection = defineType({
  name: "dynamicSection",
  title: "Dynamic Section",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", title: "Heading" }),
    defineField({ name: "content", type: "string", title: "Drop your html content here" }),
    defineField({
      name: "sectionPosition",
      title: "Select above which content you want this section",
      type: "string",
      options: {
        list: [
          { title: "Team", value: "team" },
          { title: "Writings", value: "writings" },
          { title: "Testimonials", value: "testimonials" },
          { title: "Book Call", value: "bookCall" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
});

export const textBlock = defineType({
  name: "textBlock",
  title: "Text Content",
  type: "object",
  fields: [
    defineField({ 
        name: "content", 
        type: "text", 
    }),
  ],
});
