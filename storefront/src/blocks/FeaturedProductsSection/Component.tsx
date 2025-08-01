import React from "react"
import { getRegion } from "@lib/data/regions"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FeaturedProductsSection as FeaturedProductsSectionType } from "src/payload-types"
import { StoreRegion } from "@medusajs/types"
import { Button } from "src/components/ui/button"
import FeaturedProducts from "./FeaturedProducts"
import RichText from "src/components/RichText"
import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"
import { CMSLink } from "src/components/Link"
import { DEFAULT_REGION } from "@lib/util/constant"

type Props = {}

const FeaturedProductsSection = async ({
  customInput,
  limit,
  populateBy,
  relationTo,
  isRelatedProducts,
  relatedProductsHeading,
}: Props & FeaturedProductsSectionType) => {
  const countryCode = DEFAULT_REGION
  const region = await getRegion(countryCode)
  const collectionIds = Array.isArray(customInput)
    ? customInput?.map((id: any) => id as string)
    : []

  return (
    <div className="py-12">
      <FeaturedProducts
        collectionIds={collectionIds}
        region={region as StoreRegion}
        relationTo={relationTo}
        populateBy={populateBy}
        limit={limit}
        isRelatedProducts={isRelatedProducts}
        relatedProductsHeading={relatedProductsHeading}
      />
    </div>
  )
}

export default FeaturedProductsSection

// {Array.isArray(customInput) &&
//   customInput?.map((collection: any, index: number) => {
//     console.log("collection loging", index)
//     console.log("collection", collection)

//     return (
// <div key={index}>
// <FeaturedProducts
//   collectionIds={collectionIds}
//   region={region as StoreRegion}
//   relationTo={relationTo}
// />
// </div>
// )
// })}
