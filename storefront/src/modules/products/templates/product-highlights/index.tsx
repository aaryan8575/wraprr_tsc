import React from "react"
import { ImageMedia } from "src/components/Media/ImageMedia"
import RichText from "src/components/RichText"
import type { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"

const ProductHighlights = ({ highlights }: { highlights: any }) => {
  if (!highlights || highlights.length === 0) {
    return null
  }
  return (
    <section>
      {highlights.map((highlight: any, idx: any) => (
        <div className="grid grid-cols-1 md:grid-cols-2" key={idx}>
          {idx % 2 === 0 ? (
            <>
              <ImageMedia
                resource={highlight.image}
                imgClassName="w-[100vw] aspect-[4/3]"
                pictureClassName="border border-black"
              />
              {highlight.content && (
                <div className="flex flex-col items-start justify-end">
                  <div className="border border-black md:border-l-0 md:w-3/4">
                    <h3 className="border-b border-black p-4">
                      {highlight.title}
                    </h3>
                    <RichText
                      data={highlight.content as DefaultTypedEditorState}
                      className="flex flex-col gap-2 justify-end w-full mx-0 p-4"
                      enableGutter={false}
                    />
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {highlight.content && (
                <div className="flex flex-col items-end justify-end max-md:order-1">
                  <div className="border border-black md:border-r-0 md:w-3/4">
                    <h3 className="border-b border-black p-4">
                      {highlight.title}
                    </h3>
                    <RichText
                      data={highlight.content as DefaultTypedEditorState}
                      className="flex flex-col gap-2 items-start md:items-end w-full mx-0 p-4"
                      enableGutter={false}
                    />
                  </div>
                </div>
              )}
              <ImageMedia
                resource={highlight.image}
                imgClassName="w-[100vw] aspect-[4/3]"
                pictureClassName="border border-black"
              />
            </>
          )}
        </div>
      ))}
    </section>
  )
}

export default ProductHighlights
