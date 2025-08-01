import { HttpTypes } from "@medusajs/types"
import ImageGallery from "@modules/products/components/image-gallery"
import Breadcrumbs from "@modules/products/templates/breadcrumbs"
import ProductInfo from "@modules/products/templates/product-info"
import React from "react"

type Props = {
  region: HttpTypes.StoreRegion
  product: HttpTypes.StoreProduct
}

const GeneralLayout1 = ({ product, region }: Props) => {
  return (
    <div
      className="px-container flex flex-col small:flex-row small:items-start relative py-8"
      data-testid="product-container"
    >
      <div className="py-4">
        <Breadcrumbs />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 border border-black p-0">
        <ImageGallery images={product?.images || []} />
        <ProductInfo product={product} region={region} />
      </div>
    </div>
  )
}

export default GeneralLayout1
