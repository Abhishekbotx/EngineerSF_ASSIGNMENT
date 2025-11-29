"use client"
import { urlFor } from '../../utils/image' 
import Image from 'next/image'
import Button from '../ui/Button'
import { useState } from 'react'
import { TeamSectionProps } from '../../types'


// Function to format description with {{}} for grey text and /n/n for line breaks
function formatDescription(text: string) {
  const paragraphs = text.split('/n/n')
  return paragraphs.map((paragraph, pIndex) => {
    const parts: (string | React.ReactNode)[] = []
    let lastIndex = 0
    const regex = /\{\{([^}]+)\}\}/g
    let match

    while ((match = regex.exec(paragraph)) !== null) {
      if (match.index > lastIndex) {
        parts.push(paragraph.substring(lastIndex, match.index))
      }

      parts.push(
        <span key={match.index} className="text-[#00000080]">
          {match[1]}
        </span>
      )
      lastIndex = regex.lastIndex
    }

    if (lastIndex < paragraph.length) {
      parts.push(paragraph.substring(lastIndex))
    }

    return (
      <p key={pIndex} className="text-black mb-4 leading-relaxed last:mb-0">
        {parts.length > 0 ? parts : paragraph}
      </p>
    )
  })
}

export default function TeamSection({ team }: TeamSectionProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const handleMouseEnter = (index: number) => {
    setHoverIndex(index)
  }

  const handleMouseLeave = () => {
    setHoverIndex(null)
  }

  const getImageClass = (index: number) => {
    return hoverIndex === index ? 'grayscale-0' : 'grayscale'
  }

  return (
    <section id="teams" className="">
      <h2 className="text-[1.4rem] font-medium mb-6 text-center md:text-left text-[#0000004D]" > Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 lg:gap-16">
        {team.map((member, index) => (
          <div key={member._id} className="text-center"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}>
            <div className="mb-4 flex justify-start gap-4 items-center">
              <div className="relative w-14 h-14 md:w-31 md:h-31 rounded-full overflow-hidden">
                <Image
                  src={urlFor(member.image).width(400).height(400).url()}
                  alt={member.name}
                  fill
                  className={`object-cover ${getImageClass(index)} transition-all duration-300`}
                />
              </div>
              <h3 className="text-[1.5rem] font-medium md:mb-5 text-left">{member.name}</h3>
            </div>
            <div className="mb-5 text-left">
              {formatDescription(member.description)}
            </div>
            <div className="flex flex-col md:flex-row gap-4 justify-start">
              {member.xUrl && <Button
                href={member.xUrl || ''}
                text="Follow on X"
                bgColor="bg-[#00000014]"
                textColor="text-black"
                hoverBgColor="hover:bg-black"
                hoverTextColor="hover:text-white"
                padding="px-[15px] py-[11px]"
                borderRadius="rounded-[14px]"
              />}
              {member.linkedinUrl && (
                <Button
                  href={member?.linkedinUrl || ''}
                  text="Follow on LinkedIn"
                  bgColor="bg-[#00000014]"
                  textColor="text-black"
                  hoverBgColor="hover:bg-black"
                  hoverTextColor="hover:text-white"
                  padding="px-[15px] py-[11px]"
                  borderRadius="rounded-[14px]"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

