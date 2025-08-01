import { notFound } from "next/navigation"
import { Suspense } from "react"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import { HttpTypes } from "@medusajs/types"
import FilterList from "@modules/store/components/filter-list"

export default function CategoryTemplate({
  categories,
  sortBy,
  page,
  countryCode,
}: {
  categories: HttpTypes.StoreProductCategory[]
  sortBy?: SortOptions
  page?: string
  countryCode: string
}) {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  const category = categories[categories.length - 1]
  // const parents = categories.slice(0, categories.length - 1)

  if (!category || !countryCode) {
    notFound()
  }

  return (
    <div
      className="flex small:flex-row small:items-start pb-6"
      data-testid="category-container"
    >
      {/* <RefinementList sortBy={sort} data-testid="sort-by-container" /> */}
      <div className="w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-10 py-4 md:py-10 px-container">
          <h1
            data-testid="category-page-title"
            className="text-heading3 font-medium font-caslon"
          >
            {category.name}
          </h1>

          {category.description && (
            <div className="font-light md:w-1/2 font-dm">
              <p>{category.description}</p>
            </div>
          )}
        </div>
        <div className="h-px bg-black" />
        <div className="flex flex-col md:flex-row md:items-start md:gap-4 px-container">
          <div className="w-[13%] h-full max-lg:hidden" />
          <Suspense fallback={<SkeletonProductGrid />}>
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
              categoryId={category.id}
              countryCode={countryCode}
            />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
