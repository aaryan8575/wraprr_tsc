import type { ArchiveBlock as ArchiveBlockProps } from "src/payload-types"

import configPromise from "@payload-config"
import { CollectionSlug, getPayload } from "payload"
import React from "react"

import { CollectionArchive } from "src/components/CollectionArchive"
import RichText from "src/components/RichText"

export const ArchiveBlock: React.FC<
  ArchiveBlockProps & {
    id?: string
    slug?: string
  }
> = async (props) => {
  const {
    id,
    categories,
    limit: limitFromProps,
    populateBy,
    selectedDocs,
    relationTo: relationToFromProps,
    slug,
    pageSize,
  } = props

  const relationTo =
    populateBy === "collection" ? relationToFromProps : selectedDocs

  const selectedCollection =
    selectedDocs?.map((x) => x.relationTo)[0] || relationToFromProps

  const limit = limitFromProps || 3

  let data: any[] = []

  if (populateBy === "collection") {
    const selectedCollection =
      relationToFromProps || selectedDocs?.map((x) => x.relationTo)[0]

    const payload = await getPayload({ config: configPromise })

    const flattenedCategories = categories?.map((category) => {
      if (typeof category === "object") return category.id
      else return category
    })

    if (!selectedCollection) {
      data = []
      return
    }

    const fetchedData = await payload.find({
      collection: selectedCollection,
      depth: 1,
      limit,
      ...(flattenedCategories && flattenedCategories.length > 0
        ? {
            where: {
              categories: {
                in: flattenedCategories,
              },
            },
          }
        : {}),
    })

    data = fetchedData.docs
  } else {
    if (selectedDocs?.length) {
      const filteredSelectedData = selectedDocs.map((item) => {
        if (typeof item.value === "object") return item.value
      })

      data = filteredSelectedData
    }
  }

  return (
    <div id={`block-${id}`} className="py-8 md:py-12">
      {/* {introContent && (
        <div className="px-container mb-8">
          <RichText data={introContent} enableGutter={false} />
        </div>
      )} */}
      <CollectionArchive
        selectedDocs={selectedDocs}
        data={data}
        selectedCollection={
          populateBy === "collection" ? relationToFromProps : selectedCollection
        }
        slug={slug}
        populateBy={populateBy}
        pageSize={pageSize}
      />
    </div>
  )
}
