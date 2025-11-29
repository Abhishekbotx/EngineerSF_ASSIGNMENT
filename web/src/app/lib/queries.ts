export const teamQuery = `*[_type == "team"] | order(order asc) {
  _id,
  name,
  image,
  description,
  xUrl,
  linkedinUrl,
  order
}`

export const writingsQuery = `*[_type == "writing"] | order(order asc) {
  _id,
  title,
  url,
  order
}`

export const testimonialsQuery = `*[_type == "testimonial"] | order(order asc) {
  _id,
  name,
  title,
  company,
  image,
  quote,
  order
}`

export const globalSettingsQuery = `
*[_type == "globalSettings"][0]{
  siteName,
  logo,
  analyticsId,
  homePageSections
}
`;
