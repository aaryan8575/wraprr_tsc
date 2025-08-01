import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import ProductActionsWrapper from "./product-actions-wrapper"
import { HttpTypes } from "@medusajs/types"
import Breadcrumbs from "./breadcrumbs"
import ProductSpecifications from "./product-specifications"
import ProductHighlights from "./product-highlights"
import HowItWorks from "./how-it-works"
import ProductFeatures from "./product-features"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <>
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

      {/* <ProductFeatures /> */}
      {/* <ProductHighlights /> */}
      <ProductSpecifications />
      <HowItWorks />
      <div
        className="my-16 small:my-32"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
  )
}

export default ProductTemplate
