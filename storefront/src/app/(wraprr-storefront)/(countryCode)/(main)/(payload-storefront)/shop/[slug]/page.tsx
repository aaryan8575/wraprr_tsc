import { getProductsList } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { DEFAULT_REGION } from "@lib/util/constant"
import { HttpTypes } from "@medusajs/types"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import LoadingPage from "src/components/LoadingPage"
import ProductDetailRestPage from "./sections/ProductRestPage"

interface PageProps {
  params: {
    slug: string
  }
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const urlPath = "/shop/" + slug
  const countryCode = DEFAULT_REGION

  const region = await getRegion(countryCode)

  // Fetch data in parallel using Promise.all
  const { response } = await getProductsList({
    countryCode,
    queryParams: { handle: slug },
  })

  const product = response.products[0] as HttpTypes.StoreProduct
  // const productImages = product?.images?.map((item) => item.url) || []
  // const productAllImages = [product?.thumbnail, ...productImages]

  if (!region) {
    return null
  }

  if (product.variants && product?.variants?.length <= 0) {
    return notFound()
  }

  return (
    <>
      {/* <Suspense fallback={<LoadingPage />}>
        <ProductPageTemplate product={product} />
      </Suspense> */}
      {/* <Suspense fallback={null}>
        <ProductRating />
        <ProductReviews />
        <AllProductReviews />
      </Suspense> */}
      {/* TODO: add to valid loader */}
      <Suspense fallback={<LoadingPage />}>
        <ProductDetailRestPage
          slug={slug}
          region={region}
          url={urlPath}
          product={product}
        />
      </Suspense>
    </>
  )
}
