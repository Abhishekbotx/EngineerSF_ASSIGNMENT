import { SanityImageSource } from '@sanity/image-url/lib/types/types'

export type ButtonProps = {
  href?: string
  text: string
  bgColor?: string
  textColor?: string
  hoverBgColor?: string
  hoverTextColor?: string
  padding?: string
  fontSize?: string
  fontWeight?: string
  borderRadius?: string
  border?: string
  borderColor?: string
  width?: string
  target?: '_blank' | '_self'
  onClick?: () => void
  type?: 'button' | 'submit'
  textAlign?:string
}

export interface TeamMember {
  _id: string
  name: string
  image: SanityImageSource
  description: string
  xUrl?: string
  linkedinUrl?: string
}

export interface TeamSectionProps {
  team: TeamMember[]
}

export interface Writing {
  _id: string
  title: string
  url: string
}

export interface WritingsSectionProps {
  writings: Writing[]
}

export type SectionMap = typeof map;
export type DynamicSection = { _type: "dynamicSection"; title: string; content: string,sectionPosition:string };
export type TextBlockSection = { _type: "textBlock"; content: string };
export type SectionItem = DynamicSection | TextBlockSection;


export type Toast = {
  id: number
  message: string
}

export type ToastContextValue = {
  showToast: (message: string) => void
}