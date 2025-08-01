import React from "react"
import TestimonialCard from "src/components/TestimonialCard"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "src/components/ui/carousel"
import { TestimonialsSelect } from "src/payload-types"

type Props = {
  data: TestimonialsSelect[]
  selectedCollection: string
}

const TestimonialSection = ({ data, selectedCollection }: Props) => {
  return (
    <div className="w-full">
      {/* <div className="px-container flex justify-between items-center gap-4">
        <h2 className="text-heading1 font-dm font-medium">
          {blockHeading?.headingText}
        </h2>
      </div> */}
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full flex flex-col"
      >
        <CarouselContent className="ml-container">
          {data
            .filter((testimonial) => testimonial.testimonial)
            .map((testimonial, idx) => (
              <CarouselItem
                key={testimonial.title as unknown as string}
                className={
                  "sm:basis-[60%] md:basis-[40%] lg:basis-[30%] xl:basis-[25%] 2xl:basis-[23%] basis-[90%] pl-0"
                }
              >
                <TestimonialCard
                  testimonial={testimonial}
                  idx={idx}
                  total={data.length}
                />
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
    </div>
  )
}

export default TestimonialSection
