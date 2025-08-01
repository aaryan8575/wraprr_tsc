import { cn } from "src/utilities/ui"
import React from "react"
import RichText from "src/components/RichText"

import type { ContentBlock as ContentBlockProps } from "src/payload-types"

import { CMSLink } from "src/components/Link"
import { ImageMedia } from "src/components/Media/ImageMedia"
import { RenderBlocks } from "../RenderBlocks"

export const ContentBlock: React.FC<ContentBlockProps> = (props) => {
  const { columns, introContent, isGrid } = props

  const colsSpanClasses = {
    full: "12",
    half: "6",
    oneThird: "4",
    twoThirds: "8",
  }

  return (
    <div className="px-container py-12 max-sm:py-8">
      {introContent && (
        <div className="mb-8">
          <RichText data={introContent} enableGutter={false} />
        </div>
      )}
      {columns &&
        columns?.length > 0 &&
        (() => {
          // Determine if all columns have the same size
          const allSameSize = columns.every(
            (col) => col.size === columns[0].size
          )
          let gridColsClass = "grid-cols-4 lg:grid-cols-12"
          if (allSameSize) {
            switch (columns[0].size) {
              case "full":
                gridColsClass = "grid-cols-1 md:grid-cols-1"
                break
              case "half":
                gridColsClass = "grid-cols-1 md:grid-cols-2"
                break
              case "oneThird":
                gridColsClass = "grid-cols-1 md:grid-cols-3"
                break
              case "twoThirds":
                gridColsClass = "grid-cols-1 md:grid-cols-2"
                break
              default:
                gridColsClass = "grid-cols-1 lg:grid-cols-12"
            }
          }
          return (
            <div
              className={cn(
                "grid",
                gridColsClass,
                isGrid &&
                  "border border-black max-md:divide-y md:divide-x divide-black"
              )}
              // className={`grid ${gridColsClass} border border-black max-md:divide-y md:divide-x divide-black`}
            >
              {columns?.map((col, index) => {
                const { enableLink, link, size } = col
                // If all columns are the same size, let the grid handle the width
                // Otherwise, use the old span logic
                const colClass = allSameSize
                  ? "space-y-2 h-full"
                  : cn(
                      `col-span-4 p-8 space-y-2 lg:col-span-${
                        colsSpanClasses[size!]
                      }`,
                      {
                        "md:col-span-2": size !== "full",
                      }
                    )
                return (
                  <div className={colClass} key={index}>
                    <RenderBlocks
                      blocks={
                        col?.children as Parameters<
                          typeof RenderBlocks
                        >[0]["blocks"]
                      }
                    />
                    {/* {image && <ImageMedia resource={image} />}
                    {richText && (
                      <RichText data={richText} enableGutter={false} />
                    )}
                   */}
                    {enableLink && <CMSLink {...link} />}
                  </div>
                )
              })}
            </div>
          )
        })()}
    </div>
  )
}

// import { cn } from "src/utilities/ui"
// import React from "react"
// import RichText from "src/components/RichText"

// import type { ContentBlock as ContentBlockProps } from "src/payload-types"

// import { CMSLink } from "src/components/Link"
// import { ImageMedia } from "src/components/Media/ImageMedia"

// export const ContentBlock: React.FC<ContentBlockProps> = (props) => {
//   const { columns, introContent } = props

//   const colsSpanClasses = {
//     full: "12",
//     half: "6",
//     oneThird: "4",
//     twoThirds: "8",
//   }

//   return (
//     <div className="px-container my-16">
//       {introContent && (
//         <div className="mb-8">
//           <RichText data={introContent} enableGutter={false} />
//         </div>
//       )}
//       {columns && columns?.length > 0 && (
//         <div className="grid grid-cols-4 lg:grid-cols-12 gap-y-8 gap-x-16 border border-black max-lg:divide-y lg:divide-x divide-black">
//           {columns?.map((col, index) => {
//             const { enableLink, link, richText, size, image } = col

//             return (
//               <div
//                 className={cn(
//                   `col-span-4 p-8 space-y-2 lg:col-span-${
//                     colsSpanClasses[size!]
//                   }`,
//                   {
//                     "md:col-span-2": size !== "full",
//                   }
//                 )}
//                 key={index}
//               >
//                 {image && <ImageMedia resource={image} />}

//                 {richText && <RichText data={richText} enableGutter={false} />}

//                 {enableLink && <CMSLink {...link} />}
//               </div>
//             )
//           })}
//         </div>
//       )}
//     </div>
//   )
// }
