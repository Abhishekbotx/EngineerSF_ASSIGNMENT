"use client"
import { useEffect, useRef, useState } from "react"
import EmblaCarousel, { EmblaCarouselType } from "embla-carousel"
import Image from "next/image"
import { urlFor } from "../../utils/image"
import { SanityImageSource } from "@sanity/image-url/lib/types/types"

interface Testimonial {
  _id: string
  name: string
  title: string
  company?: string
  image: SanityImageSource
  quote: string
}

interface Props {
  testimonials: Testimonial[]
}
export default function Testimonials({ testimonials }:Props) {
  const viewportRef = useRef(null)
  const emblaApi = useRef<EmblaCarouselType | null>(null)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  useEffect(() => {
    if (viewportRef.current) {
      emblaApi.current = EmblaCarousel(viewportRef.current, {
        loop: true,
        align: "start",
        skipSnaps: false,
        dragFree: false,
      })
    }

    return () => emblaApi.current?.destroy()
  }, [])

  const scrollPrev = () => emblaApi.current?.scrollPrev()
  const scrollNext = () => emblaApi.current?.scrollNext()

  return (
    <section id="testimonials" className="pt-16 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 relative">
        <h2 className="text-[1.4rem] text-center md:text-left px-5 text-[#FFFFFFB2] mb-6">
          What people are saying
        </h2>

        {/* Viewport */}
        <div className="overflow-hidden" ref={viewportRef}>
          <div className="flex gap-6">
            {testimonials.map((testimonial,index) => (
              <div className="shrink-0 w-full sm:w-[calc(50%-1.333rem)]  lg:w-[calc(33.333%-1.333rem)] flex" key={testimonial._id}>
                {/* testimonial content */}
                <div
                  key={`${testimonial._id}-${index}`}
                  data-testimonial
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                  className="shrink-0 px-5 w-full flex gap-4"
                >
                  <div className="mb-6 flex justify-center">
                    <div className="relative w-[70px] h-[70px] rounded-full overflow-hidden shrink-0">
                      <Image
                        src={urlFor(testimonial.image).width(300).height(300).url()}
                        alt={testimonial.name}
                        fill
                        className={`object-cover grayscale ${
                          hoverIndex === index ? "grayscale-0" : ""
                        } transition ease-in-out duration-300`}
                      />
                    </div>
                  </div>

                  <div className="text-left flex flex-col gap-4  ">
                    <p className="text-white leading-[30px] italic text-[1.25rem]">
                      "{testimonial.quote}"
                    </p>

                    <div className="flex gap-1">
                      <p className="font-medium text-[1.1rem]">{testimonial.name}</p>
                      <span className="text-gray-400"> - </span>
                      <p className="text-gray-400 font-normal">
                        {testimonial.title}
                        {testimonial.company && ` @ ${testimonial.company}`}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mt-6 ">
          <button
            onClick={scrollPrev}
            className="px-4 flex pb-2 absolute  py-2 font-bold  border-2 z-10 bg-black   left-10 top-48 border-gray-500 rounded-lg hover:bg-white hover:text-black transition"
          >
            ←
          </button>
          <button
            onClick={scrollNext}
            className="px-4 flex pb-2 absolute py-2 font-bold  border-2 z-10 bg-black  right-10 top-48  border-gray-500 rounded-lg hover:bg-white hover:text-black transition"
          >
            <span className="">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
