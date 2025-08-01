import React from "react"
import { TestimonialsSelect } from "src/payload-types"
import Rating from "../Rating"

type Props = {
  testimonial: TestimonialsSelect
  idx: number
  total: number
}

const TestimonialCard = ({ testimonial, idx, total }: Props) => {
  return (
    <div
      className={`flex flex-col gap-4 justify-between h-full p-4 border border-black ${
        idx === total - 1 ? "border-r" : "border-r-0"
      }`}
    >
      <h3 className="text-foreground leading-relaxed text-heading5 font-normal font-dm ">
        {testimonial.testimonial}
      </h3>

      <div className="flex flex-col gap-4">
        {testimonial.rating && (
          <Rating rating={testimonial.rating as unknown as number} />
        )}
        {/* <StarRating rating={rating} /> */}
        {testimonial.testimonialAuthor && (
          <p className="text-heading5 font-dm">
            {testimonial.testimonialAuthor}
          </p>
        )}
      </div>
    </div>
  )
}

export default TestimonialCard
