import React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "src/components/ui/carousel"
import { Card, CardContent } from "src/components/ui/card"
import Image from "next/image"

import { HttpTypes } from "@medusajs/types"

import Link from "next/link"
import { Button } from "src/components/ui/button"
import { Badge } from "src/components/ui/badge"
import { getProductsList } from "@lib/data/products"
import ProductCard from "src/components/ProductCard"
import RichText from "src/components/RichText"
import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"

type Props = {
  collectionIds: string[]
  region: HttpTypes.StoreRegion
  relationTo?: "collection" | "categories" | null | undefined
  populateBy?: "collection" | "selection" | null | undefined
  limit?: number | null | undefined
  isRelatedProducts?: boolean | null
  relatedProductsHeading?: any
}

const FeaturedProducts = async ({
  collectionIds,
  region,
  relationTo,
  populateBy,
  limit,
  isRelatedProducts,
  relatedProductsHeading,
}: Props) => {
  let pricedProducts: any[] = []

  if (relationTo === "categories") {
    const {
      response: { products },
    } = await getProductsList({
      regionId: region.id,
      queryParams: {
        category_id: collectionIds,
        limit: limit ?? undefined,
      },
    })
    pricedProducts = products
  } else if (relationTo === "collection") {
    const {
      response: { products },
    } = await getProductsList({
      regionId: region.id,
      queryParams: {
        collection_id: collectionIds,
        limit: limit ?? undefined,
        fields: "*variants.calculated_price,*categories",
      },
    })
    pricedProducts = products
  } else if (populateBy === "selection") {
    const {
      response: { products },
    } = await getProductsList({
      regionId: region.id,
      queryParams: {
        id: collectionIds,
        // limit: limit ?? undefined,
      },
    })
    pricedProducts = products
  } else {
    console.log("fatch to fail")
  }

  return (
    <div>
      {pricedProducts && pricedProducts.length && (
        <Carousel
          opts={{
            align: "start",
            containScroll: "keepSnaps",
          }}
          className="w-full flex flex-col"
        >
          {isRelatedProducts && (
            <div className="px-container flex flex-row items-center justify-between mb-8">
              {/* <h2 className="text-heading2 font-caslon font-medium max-w-lg">
                You may also like
              </h2> */}
              <RichText
                data={relatedProductsHeading as DefaultTypedEditorState}
              />
              <div className="flex flex-row">
                <CarouselPrevious className="rounded-none relative top-0 left-0 translate-y-0 border-r-0" />
                <CarouselNext className="rounded-none relative top-0 left-0 translate-y-0" />
              </div>
            </div>
          )}
          <CarouselContent className="ml-container">
            {pricedProducts &&
              pricedProducts.map((product) => (
                <CarouselItem
                  key={product.title as unknown as string}
                  className={
                    "sm:basis-[48%] md:basis-[45%] lg:basis-[35%] xl:basis-[30%] 2xl:basis-[25%] basis-[90%] pl-0 border border-black border-r-0 last:border-r last:border-r-black"
                  }
                >
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
          </CarouselContent>
          <div className="relative mx-container">
            <div className="absolute left-0 bottom-0 flex gap-0">
              <CarouselPrevious
                variant={"outline"}
                className="rounded-none hover:bg-apple left-0 top-0 hover:text-apple-foreground translate-y-0 translate-x-0 border-t-0"
              />
              <CarouselNext
                variant={"outline"}
                className="rounded-none hover:bg-apple left-0 top-0 hover:text-apple-foreground translate-y-0 translate-x-full border-t-0 border-l-0"
              />
            </div>
          </div>
        </Carousel>
      )}
    </div>
  )
}

export default FeaturedProducts
