import { WritingsSectionProps } from "../../types"
import Subscribe from "./Subscribe"

export default function WritingsSection({ writings }: WritingsSectionProps) {
  return (
    <section id="writing" className=" w-full  flex justify-center ">
      <div className=" md:w-[50%] ">
        <h2 className="text-[1.5rem] font-medium mb-4 text-[#0000004D] text-center">Some Writing</h2>
        <div className=" mb-10 space-y-3">
          {writings.map((writing) => (
            <a
              key={writing._id}
              href={writing.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-black hover:text-gray-600 hover:scale-[1.1] underline break-all transition  "
            >
              {writing.title}
            </a>
          ))}
        </div>

        <Subscribe />
      </div>
    </section>
  )
}

