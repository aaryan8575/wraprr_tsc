import { cn } from "src/utilities/ui"
import React from "react"

import { Card, CardPostData } from "src/components/Card"
import BlogSection from "src/containers/BlogSection"
import { BlogsSelect, FaqsSelect, TestimonialsSelect } from "src/payload-types"
import TestimonialSection from "src/containers/TestimonialSection"
import FaqSection from "src/containers/FaqSection"

export type Props = {
  data: CardPostData[] | any[]
  selectedCollection?: any
  populateBy?: "collection" | "selection" | null | undefined
  selectedDocs?: any
  slug?: string
  pageSize?: number
}

export const CollectionArchive: React.FC<Props> = (props) => {
  const { data, selectedCollection, populateBy, selectedDocs, slug, pageSize } =
    props

  const testimonials = (selectedDocs || [])
    .filter((x: any) => x.relationTo === "testimonials")
    .map((x: any) => x.value)

  const blogs = (selectedDocs || [])
    .filter((x: any) => x.relationTo === "blogs")
    .map((x: any) => x.value)

  const faqs = (selectedDocs || [])
    .filter((x: any) => x.relationTo === "faqs")
    .map((x: any) => x.value)

  return (
    <div>
      {selectedCollection === "posts" &&
        (populateBy === "collection" || populateBy === "selection") && (
          <div className={cn("px-container")}>
            <div>
              <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-y-4 gap-x-4 lg:gap-y-8 lg:gap-x-8 xl:gap-x-8">
                {data?.map((result, index) => {
                  if (typeof result === "object" && result !== null) {
                    return (
                      <div className="col-span-4" key={index}>
                        <Card
                          className="h-full"
                          doc={result}
                          relationTo="posts"
                          showCategories
                        />
                      </div>
                    )
                  }

                  return null
                })}
              </div>
            </div>
          </div>
        )}
      {selectedCollection === "blogs" &&
        (populateBy === "collection" || populateBy === "selection") && (
          <>
            {selectedCollection === "blogs" && populateBy === "collection" ? (
              <BlogSection
                slug={slug}
                data={data as BlogsSelect[]}
                selectedCollection={selectedCollection}
                pageSize={pageSize}
              />
            ) : (
              <BlogSection
                slug={slug}
                data={blogs as BlogsSelect[]}
                selectedCollection={selectedCollection}
                pageSize={pageSize}
              />
            )}
          </>
        )}
      {selectedCollection === "testimonials" &&
        (populateBy === "collection" || populateBy === "selection") && (
          <>
            {selectedCollection === "testimonials" &&
            populateBy === "collection" ? (
              <TestimonialSection
                data={data as TestimonialsSelect[]}
                selectedCollection={selectedCollection}
              />
            ) : (
              <TestimonialSection
                data={testimonials as TestimonialsSelect[]}
                selectedCollection={selectedCollection}
              />
            )}
          </>
        )}
      {selectedCollection === "faqs" &&
        (populateBy === "collection" || populateBy === "selection") && (
          <>
            {selectedCollection === "faqs" && populateBy === "collection" ? (
              <FaqSection
                data={data as FaqsSelect[]}
                selectedCollection={selectedCollection}
              />
            ) : (
              <FaqSection
                data={faqs as FaqsSelect[]}
                selectedCollection={selectedCollection}
              />
            )}
          </>
        )}
    </div>
  )
}

{
  /* {posts?.map((result, index) => {
    if (typeof result === "object" && result !== null) {
      return (
        <div className="col-span-4" key={index}>
          <Card
            className="h-full"
            doc={result}
            relationTo="posts"
            showCategories
          />
        </div>
      )
    }

    return null
  })} */
}
