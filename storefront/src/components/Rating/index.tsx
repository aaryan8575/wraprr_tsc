import React from "react"
import { Star, StarOff } from "lucide-react"

interface RatingProps {
  rating: number // number of filled stars (0-5)
}

const MAX_STARS = 5

const Rating: React.FC<RatingProps> = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[...Array(MAX_STARS)].map((_, i) =>
        i < rating ? (
          <Star key={i} className="w-5 h-5" color="#22c55e" fill="#22c55e" />
        ) : (
          <Star key={i} className="w-5 h-5" color="#22c55e" fill="none" />
        )
      )}
    </div>
  )
}

export default Rating
