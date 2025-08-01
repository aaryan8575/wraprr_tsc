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

const ImageGallery = ({ images }: ImageGalleryProps) => {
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
    <div className="flex flex-col lg:border-r max-lg:border-b border-black">
      <div className="relative w-full">
        <Carousel
          opts={{
            align: "start",
            startIndex: activeIndex,
          }}
          setApi={setApi}
          className=""
        >
          <CarouselContent className="" onClick={() => setshow(!show)}>
            {displayImages.map((item, index) => {
              const isDefault = item.url === DEFAULT_IMAGE.url

              return (
                <CarouselItem key={index} className="">
                  <div
                    className={cn(
                      "relative w-full aspect-square flex items-center justify-center"
                    )}
                  >
                    {isDefault ? (
                      <Image
                        src={item.url}
                        alt="image"
                        title="product model image"
                        width={200}
                        height={200}
                        className="object-contain"
                        style={{ maxWidth: 80, maxHeight: 80 }}
                      />
                    ) : (
                      <Image
                        src={item.url}
                        alt="image"
                        title="product model image"
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                </CarouselItem>
              )
            })}
          </CarouselContent>

          {displayImages.length > 1 && (
            <>
              <CarouselPrevious className="absolute top-1/2 -translate-y-1/2 left-2 z-10 w-8 h-8 bg-white/80 rounded-sm border shadow-md flex items-center justify-center">
                <ChevronLeftIcon className="h-6 w-6" />
              </CarouselPrevious>
              <CarouselNext className="absolute top-1/2 -translate-y-1/2 right-2 z-10 w-8 h-8 bg-white/80 rounded-sm border shadow-md flex items-center justify-center">
                <ChevronRightIcon className="h-6 w-6" />
              </CarouselNext>
            </>
          )}
        </Carousel>
      </div>

      <div className="flex justify-center items-center h-8 gap-2 border border-y border-x-0 border-black">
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

      <div className="flex flex-row gap-4 w-full pl-2 py-2">
        {images.map((item, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "relative w-20 h-20 overflow-hidden border transition-all",
              activeIndex === index
                ? "border-black opacity-70 hover:opacity-100"
                : "border-gray-200"
            )}
            style={{ aspectRatio: "1/1" }}
          >
            <Image
              src={item.url}
              alt={`Thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="80px"
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ImageGallery
