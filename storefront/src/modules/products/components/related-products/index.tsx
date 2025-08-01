import { getRegion } from "@lib/data/regions"
import { getProductsList } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import ProductCard from "src/components/ProductCard"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "src/components/ui/carousel"

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  countryCode: string
}

type StoreProductParamsWithTags = HttpTypes.StoreProductParams & {
  tags?: string[]
}

type StoreProductWithTags = HttpTypes.StoreProduct & {
  tags?: { value: string }[]
}

export default async function RelatedProducts({
  product,
  countryCode,
}: RelatedProductsProps) {
  const region = await getRegion(countryCode)

  if (!region) {
    const queryParams: StoreProductParamsWithTags = {}
  }

  // edit this function to define your related products logic
  const queryParams: StoreProductParamsWithTags = {}
  if (region?.id) {
    queryParams.region_id = region.id
  }
  // if (product.collection_id) {
  //   queryParams.collection_id = [product.collection_id]
  // }
  // const productWithTags = product as StoreProductWithTags
  // if (productWithTags.tags) {
  //   queryParams.tags = productWithTags.tags
  //     .map((t) => t.value)
  //     .filter(Boolean) as string[]
  // }
  // queryParams.is_giftcard = false

  const products = await getProductsList({
    queryParams,
    countryCode,
  }).then(({ response }) => {
    return response.products.filter(
      (responseProduct) => responseProduct.id !== product.id
    )
  })

  if (!products || !products?.length) {
    return null
  }

  return (
    <div className="product-page-constraint">
      <Carousel className="px-0">
        <div className="px-container flex flex-row items-center justify-between mb-8">
          <h2 className="text-heading2 font-caslon font-medium max-w-lg">
            You may also like
          </h2>
          <div className="flex flex-row">
            <CarouselPrevious className="rounded-none relative top-0 left-0 translate-y-0 border-r-0" />
            <CarouselNext className="rounded-none relative top-0 left-0 translate-y-0" />
          </div>
        </div>
        <CarouselContent className="ml-container">
          {products &&
            products.map((product) => (
              <CarouselItem
                key={product.title as unknown as string}
                className={
                  "sm:basis-[40%] md:basis-[30%] xl:basis-[30%] 2xl:basis-[25%] basis-[90%] pl-0 border border-black border-r-0 last:border-r last:border-r-black"
                }
              >
                <ProductCard product={product} />
              </CarouselItem>
            ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}
