import ProductHighlights from "@modules/products/templates/product-highlights"
import React from "react"
import { ProductFeatureHighlights as ProductFeatureHighlightsType } from "src/payload-types"

type Props = {}

const ProductFeatureHighlights = (props: ProductFeatureHighlightsType) => {
  const { highlights } = props

  return (
    <>
      <ProductHighlights highlights={highlights} />
    </>
  )
}

export default ProductFeatureHighlights
