import React from "react"
import FeaturedCategories from "./FeaturedCategories"
import { FeaturedCategoriesSection as FeaturedCategoriesSectionType } from "src/payload-types"

export const FeaturedCategoriesSection: React.FC<
  FeaturedCategoriesSectionType
> = ({ customInput, limit, populateBy, discountBox, links }) => {
  const collectionIds = Array.isArray(customInput)
    ? customInput?.map((id: any) => id as string)
    : []

  return (
    <section className="py-12">
      <FeaturedCategories
        collectionIds={collectionIds}
        populateBy={populateBy}
        limit={limit}
        discountBox={discountBox}
        links={links}
      />
    </section>
  )
}
