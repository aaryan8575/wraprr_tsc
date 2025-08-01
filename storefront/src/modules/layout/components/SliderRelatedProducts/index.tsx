import React, { Fragment } from "react"
import CartSliderItem from "../CartSlliderItem"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "src/components/ui/carousel"
import ProductCard from "src/components/ProductCard"
import { HttpTypes, StoreProduct } from "@medusajs/types"

type Props = {
  pricedProducts: StoreProduct[]
}

const SliderRelatedProducts = ({ pricedProducts }: Props) => {
  return (
    <div className="py-4 border-y border-black space-y-2">
      <p className="px-4">You may also like ...</p>
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full flex flex-col"
      >
        <CarouselContent className="ml-4">
          {pricedProducts &&
            pricedProducts?.slice(0, 5)?.map((product: any) => (
              <CarouselItem
                key={product.title as unknown as string}
                className={
                  "sm:basis-[30%] md:basis-[28%] basis-[45%] pl-0 border border-black border-r-0 last:border-r last:border-r-black"
                }
              >
                <ProductCard product={product} slider />
              </CarouselItem>
            ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}

export default SliderRelatedProducts
