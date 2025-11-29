import page from "./documents/page"
import team from "./documents/team"
import testimonial from "./documents/testimonial"
import writing from "./documents/writing"
import blockContent from "./objects/blockContent"
import globalSettings from "./objects/globalSettings"
import { dynamicSection, textBlock } from "./objects/pageSections"

export const schemaTypes = [
    team, 
    testimonial, 
    writing,
    globalSettings,
    dynamicSection,
    textBlock,
]
