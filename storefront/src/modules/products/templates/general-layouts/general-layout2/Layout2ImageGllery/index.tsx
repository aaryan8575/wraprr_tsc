"use client"
import { HttpTypes } from "@medusajs/types"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "src/components/ui/carousel"
import { cn } from "src/utilities/ui"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const DEFAULT_IMAGE = {
  url: "/images/default_image.png", // Change this to your actual default image path
}

const Layout2ImageGllery = ({ images }: ImageGalleryProps) => {
  const [api, setApi] = useState<CarouselApi>()
  const [show, setshow] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  // Sync carousel with activeIndex
  useEffect(() => {
    if (api && typeof api.scrollTo === "function") {
      api.scrollTo(activeIndex)
    }
  }, [activeIndex, api])

  // Sync activeIndex with carousel (arrows, swipe, etc)
  useEffect(() => {
    if (!api) return
    const onSelect = () => {
      setActiveIndex(api.selectedScrollSnap())
    }
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  const displayImages = images && images.length > 0 ? images : [DEFAULT_IMAGE]

  return (
    <div className="flex flex-col gap-8 lg:border-r border-black">
      <div className="flex gap-4 p-4">
        <Carousel
          orientation={"vertical"}
          opts={{ align: "start" }}
          // setApi={setApi1}
          className="max-w-[100px] relative max-lg:hidden w-full"
        >
          <CarouselContent className="lg:max-h-[496px] max-h-[329px]">
            {displayImages?.map((item, index) => (
              <CarouselItem
                key={index}
                className={"basis-1/4 z-30"}
                onClick={() => {
                  setActiveIndex(index)
                  api?.scrollTo(index)
                  // api1?.scrollTo(index)
                }}
              >
                <div
                  className={cn(
                    "p-1 max-w-[100px] aspect-square relative overflow-hidden ",
                    { ["border border-black"]: activeIndex == index }
                  )}
                >
                  <Image
                    loading="lazy"
                    src={item.url}
                    alt="product image"
                    title="products"
                    fill
                    sizes="10vw"
                    className="object-cover"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {displayImages.length > 4 && (
            <>
              <CarouselPrevious className="absolute right-1/2 w-2 h-32 -top-16 rounded-none  bg-white/50 hover:bg-white disabled:hidden border-none">
                {/* <CarouselPrevious className="border-none rounded-none aspect-square absolute right-1/2 -top-6 z-10 bg-transparent shadow-none max-lg:hidden"> */}
                <ChevronLeftIcon className="h-8 w-8" />
              </CarouselPrevious>
              <CarouselNext
                className="absolute right-1/2 w-2 h-32 rounded-none -bottom-16  bg-white/50 hover:bg-white disabled:hidden border-none"
                // className="border-none absolute rounded-none aspect-square right-1/2 -bottom-5 z-10 bg-transparent shadow-none max-lg:hidden"
                onClick={() => {
                  setActiveIndex(activeIndex + 1)
                }}
              >
                <ChevronRightIcon className="h-4 w-4" />
              </CarouselNext>
            </>
          )}
        </Carousel>
        <Carousel
          opts={{
            align: "start",
            startIndex: activeIndex,
          }}
          setApi={setApi}
          className="w-full"
        >
          <CarouselContent
            className=""
            onClick={(e) => {
              setshow(!show)
            }}
          >
            {displayImages?.map((item, index) => (
              <CarouselItem key={index} className="w-full">
                <div className={cn(`relative aspect-square`)}>
                  <Image
                    src={item.url}
                    alt="image"
                    title="product model image"
                    fill
                    sizes={"max-width: 1024px) 100vw, 50vw"}
                    className={"object-cover"}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {/* <CarouselPrevious className="absolute left-0 h-full rounded-none  bg-white/50 hover:bg-white disabled:hidden w-2 border-none">
          <ChevronLeftIcon className="h-4 w-4" />
        </CarouselPrevious>
        <CarouselNext className="absolute right-0 h-full rounded-none  bg-white/50 hover:bg-white disabled:hidden w-2 border-none">
          <ChevronRightIcon className="h-4 w-4" />
        </CarouselNext> */}
          <div className="group-hover:flex hidden w-full justify-center items-center gap-5 absolute bottom-2">
            {displayImages?.map((item, index) => (
              <div
                className={cn(
                  "w-2 aspect-square rounded-full border border-black cursor-pointer",
                  { ["border-[2px] bg-black"]: activeIndex == index }
                )}
                onClick={(e) => {
                  e.stopPropagation
                  setActiveIndex(index)
                }}
                key={index}
              ></div>
            ))}
          </div>
        </Carousel>
      </div>
      <div className="flex justify-center items-center border border-y-black border-x-0 h-8 gap-2 mt-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to image ${index + 1}`}
            className={cn(
              "h-1.5 transition-all duration-200",
              activeIndex === index
                ? "bg-[#DACCAA] w-10"
                : "bg-[#E9E1CD]/50 w-10"
            )}
            style={{ minWidth: "2.5rem" }}
          />
        ))}
      </div>
    </div>
  )
}

export default Layout2ImageGllery
