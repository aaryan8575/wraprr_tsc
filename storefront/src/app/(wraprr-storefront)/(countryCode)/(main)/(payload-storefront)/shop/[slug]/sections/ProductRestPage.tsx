import { HttpTypes } from "@medusajs/types"
import { RequiredDataFromCollectionSlug } from "payload"
import { draftMode } from "next/headers"
import { RenderBlocks } from "src/blocks/RenderBlocks"
import queryProductBySlug from "@lib/payload/queryProductBySlug"
import { LivePreviewListener } from "src/components/LivePreviewListener"
import { PayloadRedirects } from "src/components/PayloadRedirects"
import { RenderHero } from "src/heros/RenderHero"
import { RenderGeneralLayout } from "src/blocks/ProductGeneralSection/RenderGeneralLayout"
import { notFound } from "next/navigation"
import { getProductByHandle } from "@lib/data/products"
import { Suspense } from "react"
import Breadcrumbs from "@modules/products/templates/breadcrumbs"
import ImageGallery from "@modules/products/components/image-gallery"
import ProductInfo from "@modules/products/templates/product-info"

type SectionProps = {
  slug: string
  region: HttpTypes.StoreRegion
  url: string

  product: HttpTypes.StoreProduct
}

const ProductDetailRestPage = async ({
  slug,
  region,
  url,

  product,
}: SectionProps) => {
  const { isEnabled: draft } = await draftMode()

  if (!region) {
    notFound()
  }

  let productPage

  productPage = await queryProductBySlug({
    slug,
  })

  if (!productPage) {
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

  if (
    !productPage?.general?.General ||
    productPage?.general?.General.length === 0
  ) {
    return null
  }
  const { detail, general, product_handle } = productPage

  const pricedProduct = await getProductByHandle(
    product_handle as string,
    region.id
  )
  if (!pricedProduct) {
    notFound()
  }

  return (
    <>
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <RenderGeneralLayout
        {...general}
        product={pricedProduct}
        region={region}
      />

      {detail && detail?.Details && (
        <RenderBlocks
          blocks={
            detail?.Details as Parameters<typeof RenderBlocks>[0]["blocks"]
          }
          slug={slug}
        />
      )}
    </>
  )
}
export default ProductDetailRestPage
