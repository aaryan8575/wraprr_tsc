import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"
import FilterList from "../components/filter-list"
import { HttpTypes } from "@medusajs/types"
import { getCategoryByHandle } from "@lib/data/categories"
import { getProductTypeByValue } from "@lib/data/products"
import { searchProductsWithFilter } from "@lib/data/search"

type Search = {
  category?: string[]
  type?: string
  industry?: string
}

const StoreTemplate = async ({
  sortBy,
  page,
  countryCode,
  categories,
  types,
  brands,
  searchParams,
}: // productCount,
{
  sortBy?: SortOptions
  page?: string
  countryCode: string
  categories: HttpTypes.StoreProductCategory[]
  types: any
  brands: any
  searchParams: Search
  // productCount: number
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  // const filteredCategories = searchParams.category
  //   ? await getCategoryByHandle(searchParams.category)
  //   : undefined
  const awaitedSearchParams = await searchParams

  const filter = [
    awaitedSearchParams?.category &&
      `categories.name = '${awaitedSearchParams?.category}'`,
    awaitedSearchParams?.type && `type = '${awaitedSearchParams?.type}'`,
    awaitedSearchParams?.industry &&
      `brand = '${awaitedSearchParams?.industry}'`,
  ].filter(Boolean) as string[]

  const data = await searchProductsWithFilter({ filter })

  const productIds = data ? data?.map((item: any) => item.id) : undefined

  // const categoryIds = filteredCategories?.product_categories?.map(
  //   (cat) => cat.id
  // )

  // const filteredTypes = searchParams.type
  //   ? await getProductTypeByValue(searchParams.type)
  //   : undefined

  // const typeId = filteredTypes?.product_types?.map((type) => type.id)

  // console.log(filteredTypes, "filteredTypes")

  return (
    <div className="border-b border-black max-sm:pt-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-10 md:py-14 pb-6 sm:pb-0 px-container">
        <h3>Shop Sustainable Packaging</h3>
        <p className="font-light md:w-1/2">
          Eco-friendly, compostable, and recyclable packaging designed for
          businesses that care. Browse our selection and make the switch to
          sustainable packaging today!
        </p>
      </div>
      <div className="h-px bg-black" />
      <div
        className="flex flex-col md:flex-row md:items-start md:gap-4 px-container"
        data-testid="category-container"
      >
        {/* <FilterList categories={categories} types={types} /> */}
        <FilterList categories={categories} types={types} brands={brands} />
        <div className="w-[1.5px] self-stretch bg-black" />
        <div className="w-full md:pl-2">
          <Suspense fallback={<SkeletonProductGrid />}>
            {productIds?.length > 0 ? (
              <PaginatedProducts
                sortBy={sort}
                page={pageNumber}
                countryCode={countryCode}
                productsIds={productIds}
                // categoryId={filteredCategories?.[0]?.id}
                // typeId={typeId?.[0]}
              />
            ) : (
              <div>No products found</div>
            )}
          </Suspense>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
