import { SectionItem } from "../../types";
import DynamicSection from "../section/dynamicSection";
import TextBlock from "../section/textBlock";


export function PageRenderer({ sections }: { sections?: SectionItem[] | null }) {
  if (!sections) return null;

  return sections.map((section, i) => {
    if (section._type === "dynamicSection") {
      return <DynamicSection key={i} data={section} />;
    } else if (section._type === "textBlock") {
      return <TextBlock key={i} data={section} />;
    }
    return null;
  });
}
