import React from "react"

import type { CallToActionBlock as CTABlockProps } from "src/payload-types"
import { Star, ArrowRight } from "lucide-react"
import { ImageMedia } from "src/components/Media/ImageMedia"
import { CMSLink } from "src/components/Link"
import RichText from "src/components/RichText"
import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"

type Props = CTABlockProps

const PurposeSection = ({ points, images, richText, links }: Props) => {
  return (
    <section>
      <div className="border border-black overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-black">
          {/* Left Content Section */}
          <div className="p-4 md:p-8 lg:p-12 flex flex-col gap-8 justify-between bg-white">
            {/* Main Content */}
            <div className="flex flex-col gap-8">
              {/* Title */}
              <RichText data={richText as DefaultTypedEditorState} />

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
                {points &&
                  points?.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <ArrowRight className="w-5 h-5 text-gray-600 mt-1 flex-shrink-0" />
                      <span className="text-subtitle font-dm leading-relaxed">
                        {item.point}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col sm:flex-row">
              {/* All Products Button */}
              {links &&
                links.length > 0 &&
                links.map((link) => (
                  <CMSLink
                    key={link.id}
                    {...link.link}
                    className="rounded-none flex-1"
                  />
                ))}

              {/* Rating */}
              {/* <div className="flex items-center gap-2 flex-1 justify-center bg-gray-50 px-4 py-2 border border-black">
                <Star className="w-5 h-5 text-orange-500 fill-current" />
                <span className="text-sm font-semibold font-dm">4.89/5</span>
                <span className="text-sm text-gray font-dm">Rating on G2</span>
              </div> */}
            </div>
          </div>

          {/* Right Images Section */}
          <div className="relative flex flex-col">
            {images?.map((image) => (
              <div key={image.id} className="flex-1 relative overflow-hidden">
                <ImageMedia
                  resource={image.image}
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PurposeSection
