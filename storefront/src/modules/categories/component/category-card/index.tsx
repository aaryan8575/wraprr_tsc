import { HttpTypes } from "@medusajs/types"
import Image from "next/image"
import Link from "next/link"
import React from "react"

type CategoryDetails = {
  category_details?: {
    id: string
    thumbnail?: string
    media?: any
    product_aspect_ratio?: number | null
    product_bg_color?: string | null
    variant_as_product?: boolean
    created_at: string
    updated_at: string
    deleted_at?: string | null
  }
}

type Props = {
  category: HttpTypes.StoreProductCategory & CategoryDetails
}

const CategoryCard = ({ category }: Props) => {
  return (
    <Link
      key={category.id}
      href={`/categories/${category?.handle}`}
      className="flex flex-col divide-y divide-black bg-white"
    >
      <h3 className="text-heading3 font-normal font-caslon text-center py-2 flex-1">
        {category.name}
      </h3>
      <div className="relative aspect-square w-full">
        {category?.category_details?.thumbnail && (
          <Image
            src={category?.category_details?.thumbnail}
            fill
            className="object-cover"
            alt={category.name}
          />
        )}
      </div>
    </Link>
  )
}

export default CategoryCard
