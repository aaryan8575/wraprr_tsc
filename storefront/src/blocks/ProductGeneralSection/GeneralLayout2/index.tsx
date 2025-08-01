import { HttpTypes } from "@medusajs/types"
import ImageGallery from "@modules/products/components/image-gallery"
import Breadcrumbs from "@modules/products/templates/breadcrumbs"
import ProductGeneralLayout2 from "@modules/products/templates/general-layouts/general-layout2"
import ProductInfo from "@modules/products/templates/product-info"
import React from "react"

type Props = {
  region: HttpTypes.StoreRegion
  product: HttpTypes.StoreProduct
}

const GeneralLayout2 = ({ product, region }: Props) => {
  return <ProductGeneralLayout2 product={product} region={region} />
}

export default GeneralLayout2
