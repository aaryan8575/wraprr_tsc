import { Metadata } from "next"

import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import StoreTemplate from "@modules/store/templates"
import { getCategoriesList } from "@lib/data/categories"
import { getProductsList, getProductTypes } from "@lib/data/products"
import { getProductBrands } from "@lib/data/brands"
import { DEFAULT_REGION } from "@lib/util/constant"

export const metadata: Metadata = {
  title: "Store",
  description: "Explore all of our products.",
}

type Params = {
  searchParams: {
    sortBy?: SortOptions
    page?: string
    category?: string[]
    type?: string
    industry?: string
  }
  params: {
    countryCode: string
  }
}

export default async function StorePage({ searchParams, params }: Params) {
  const { sortBy, page } = searchParams

  const { product_categories } = await getCategoriesList()

  const product_types = await getProductTypes()

  const product_brands = await getProductBrands()

  // const products = await getProductsList({ countryCode: DEFAULT_REGION })

  return (
    <StoreTemplate
      sortBy={sortBy}
      page={page}
      countryCode={DEFAULT_REGION}
      categories={product_categories}
      types={product_types}
      brands={product_brands}
      searchParams={searchParams}
      // productCount={products.response.count}
    />
  )
}
