"use client"

import React, { useCallback, useEffect, useState } from "react"

import type { Page } from "src/payload-types"

import { CMSLink } from "src/components/Link"
import { Media } from "src/components/Media"
import RichText from "src/components/RichText"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "src/components/ui/carousel"
import Image from "next/image"
import { Button } from "src/components/ui/button"
import Autoplay from "embla-carousel-autoplay"
import { ImageMedia } from "src/components/Media/ImageMedia"
import { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical"
import { cn } from "src/utilities/ui"

interface MediaItem {
  id: string
  url: string
  alt: string
  title?: string
  description?: string
  link?: {
    url: string
    label: string
  }
}

interface MediumImpactHeroProps {
  type?: string
  mediaArray?: MediaItem[]
}

// Sample data to demonstrate the carousel
const sampleSlides: MediaItem[] = [
  {
    id: "1",
    url: "/images/footerimage.png",
    alt: "Sustainable Packaging for a Greener Future",
    title: "Sustainable Packaging for a",
    description: "Greener Future",
    link: {
      url: "/shop",
      label: "SHOP NOW",
    },
  },
  {
    id: "2",
    url: "/images/footerimage.png",
    alt: "Eco-Friendly Solutions",
    title: "Eco-Friendly Solutions for",
    description: "Better Tomorrow",
    link: {
      url: "/solutions",
      label: "LEARN MORE",
    },
  },
  {
    id: "3",
    url: "/images/footerimage.png",
    alt: "Innovation in Sustainability",
    title: "Innovation in",
    description: "Sustainability",
    link: {
      url: "/innovation",
      label: "DISCOVER",
    },
  },
]

export const MediumImpactHero: React.FC<Page["hero"]> = ({
  type,
  mediaArray,
}) => {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  const isValidMediaItemArray = (arr: any[]): arr is MediaItem[] =>
    Array.isArray(arr) &&
    arr.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        "url" in item &&
        "alt" in item
    )

  const slides: MediaItem[] =
    Array.isArray(mediaArray) && isValidMediaItemArray(mediaArray)
      ? mediaArray
      : sampleSlides

  // Initialize autoplay plugin
  const autoplayPlugin = Autoplay({
    delay: 2000,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
    playOnInit: true,
    stopOnLastSnap: false,
  })

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  const scrollTo = useCallback(
    (index: number) => {
      api?.scrollTo(index)
    },
    [api]
  )

  return (
    <div className="w-full overflow-hidden">
      <Carousel
        setApi={setApi}
        plugins={[autoplayPlugin]}
        opts={{
          align: "start",
          loop: true,
        }}
        className="relative"
      >
        <CarouselContent className="">
          {mediaArray &&
            mediaArray.length > 0 &&
            mediaArray.map((slide, index) => (
              <CarouselItem key={slide.id} className="relative">
                {/* Mobile: Stacked layout */}
                <div className="block md:hidden">
                  <div className="flex flex-col gap-4">
                    {/* Image with aspect ratio */}
                    <div className="relative w-full aspect-[4/3]">
                      <ImageMedia
                        resource={slide.image}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Text section */}
                    <div className="px-4 py-6 flex flex-col gap-4">
                      <RichText
                        data={slide.bannerHeading as SerializedEditorState}
                        enableGutter={false}
                        className="font-caslon"
                      />
                      <div className="flex gap-4 justify-start flex-wrap">
                        {slide.links &&
                          slide.links.length > 0 &&
                          slide.links?.map((link) => (
                            <CMSLink
                              key={link.id}
                              size={"lg"}
                              {...link.link}
                              className={cn(
                                "rounded-none px-6 py-3 text-base font-semibold tracking-wider w-full max-w-xs",
                                {
                                  "bg-transparent border border-black hover:bg-primary hover:text-primary-foreground":
                                    link.link.appearance === "outline",
                                }
                              )}
                            />
                          ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop: Absolute image + overlayed content */}
                <div className="hidden md:block relative h-full">
                  {/* Background Image */}
                  <div className="relative w-full aspect-[4/1]">
                    <ImageMedia
                      resource={slide.image}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute z-10 top-0 left-0 flex items-center h-full">
                    <div className="px-container flex items-center">
                      <div className="max-w-2xl flex flex-col gap-4">
                        <RichText
                          data={slide.bannerHeading as SerializedEditorState}
                          enableGutter={false}
                          className="font-caslon text-white"
                        />
                        <div className="flex gap-4 justify-start">
                          {slide.links &&
                            slide.links.length > 0 &&
                            slide.links?.map((link) => (
                              <CMSLink
                                key={link.id}
                                {...link.link}
                                className={cn(
                                  "rounded-none border border-black bg-white text-black hover:bg-black hover:text-white px-4 lg:px-6 lg:py-3 text-base font-semibold tracking-wider w-full max-w-xs",
                                  {
                                    "bg-transparent hover:bg-primary hover:text-primary-foreground":
                                      link.link.appearance === "outline",
                                  }
                                )}
                              />
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
        </CarouselContent>

        {/* Progress Indicators */}
        <div className="max-md:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-full px-container">
          <div className="flex">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className="flex-1 relative group"
                aria-label={`Go to slide ${index + 1}`}
              >
                <div className="h-1 bg-white/30 rounded-none overflow-hidden">
                  <div
                    className={`h-full bg-white transition-all duration-300 ${
                      index === current - 1 ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </Carousel>
    </div>
  )
}

// <div className="">
//   <div className="container mb-8">
//     {richText && (
//       <RichText className="mb-6" data={richText} enableGutter={false} />
//     )}

//     {Array.isArray(links) && links.length > 0 && (
//       <ul className="flex gap-4">
//         {links.map(({ link }, i) => {
//           return (
//             <li key={i}>
//               <CMSLink {...link} />
//             </li>
//           )
//         })}
//       </ul>
//     )}
//   </div>
//   <div className="container ">
//     {media && typeof media === "object" && (
//       <div>
//         <Media
//           className="-mx-4 md:-mx-8 2xl:-mx-16"
//           imgClassName=""
//           priority
//           resource={media}
//         />
//         {media?.caption && (
//           <div className="mt-3">
//             <RichText data={media.caption} enableGutter={false} />
//           </div>
//         )}
//       </div>
//     )}
//   </div>
// </div>
