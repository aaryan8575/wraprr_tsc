import React from "react"
import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"
import { CMSLink } from "src/components/Link"
import { ImageMedia } from "src/components/Media/ImageMedia"
import RichText from "src/components/RichText"

type Props = {
  keypoints: any
  patners: any
  links: any
  richText: any
  images: any
}

const WhyUsSection = ({
  keypoints,
  patners,
  links,
  richText,
  images,
}: Props) => {
  return (
    <section className="flex flex-col gap-4">
      {/* Main Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xl:gap-8 border border-black">
        {/* Left Image Section */}
        <div className="relative w-full aspect-square">
          <ImageMedia
            resource={images[0].image}
            fill
            imgClassName="object-cover"
          />
        </div>

        {/* Right Content Section */}
        <div className="flex flex-col justify-center gap-4 xl:gap-8 p-4 lg:px-8">
          <RichText data={richText as DefaultTypedEditorState} />

          {/* Features List */}
          <div className="flex flex-col gap-4">
            {keypoints?.map((item: any, index: number) => (
              <div key={index} className="flex items-start space-x-4">
                {item.image && (
                  <ImageMedia
                    resource={item.image}
                    imgClassName="w-8 aspect-square"
                  />
                )}
                {item.richText && (
                  <div>
                    <RichText data={item.richText} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="max-lg:border max-lg:border-t-0 max-lg:border-x-0 max-lg:border-b-black flex gap-4 max-lg:justify-center">
            {links?.map((link, index) => (
              <CMSLink
                key={index}
                {...link.link}
                className="py-2 xl:pt-8 uppercase text-subtitle lg:underline lg:underline-offset-4"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Trust Section */}
      <div className="w-full">
        <div className="grid md:grid-cols-[20%_1fr] items-center gap-2">
          {/* Title */}
          {/* <div className=""> */}
          <h3 className="text-subtitle font-normal text-gray font-dm">
            {patners?.title}
          </h3>
          {/* </div> */}

          {/* Scrollable Logos */}
          <div className="overflow-x-auto no-scrollbar w-full">
            <div className="flex gap-2 md:gap-4 min-w-max py-2">
              {patners?.partnerImages?.map((logo, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 bg-card rounded-lg shadow-soft hover:shadow-medium transition-all duration-300 min-w-[120px] w-[120px] sm:w-[140px]"
                >
                  <ImageMedia resource={logo.image} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUsSection
