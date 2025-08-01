import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"
import React from "react"
import { ImageMedia } from "src/components/Media/ImageMedia"
import RichText from "src/components/RichText"

export default function ProductFeatures({
  richText,
  images,
}: {
  richText: any
  images: any
}) {
  return (
    <div className="flex flex-col md:flex-row h-full items-start gap-4 bg-white p-4">
      <ImageMedia resource={images?.[0].image} />
      <RichText data={richText as DefaultTypedEditorState} />
      {/* <div>
        <h3 className="text-xl font-semibold text-black mb-1">
          {feature.title}
        </h3>
        <p className="text-sm text-gray-500">{feature.description}</p>
      </div> */}
    </div>
  )
}
