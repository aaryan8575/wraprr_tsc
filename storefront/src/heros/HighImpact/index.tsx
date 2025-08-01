"use client"
import { useHeaderTheme } from "src/providers/HeaderTheme"
import React, { useEffect } from "react"

import type { Page } from "src/payload-types"

import { CMSLink } from "src/components/Link"
import { Media } from "src/components/Media"
import RichText from "src/components/RichText"
import { ImageMedia } from "src/components/Media/ImageMedia"

export const HighImpactHero: React.FC<Page["hero"]> = ({
  links,
  media,
  richText,
}) => {
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme("dark")
  })

  return (
    <section data-theme="dark">
      <div className="border border-black flex flex-col md:flex-row">
        <div className="flex flex-1 px-6 items-center max-sm:min-h-[380px]">
          {richText && (
            <RichText className="" data={richText} enableGutter={false} />
          )}
        </div>
        <div className="relative aspect-square h-full flex flex-1">
          <ImageMedia
            fill
            imgClassName="object-cover"
            priority
            resource={media}
          />
        </div>
      </div>
    </section>
  )
}
