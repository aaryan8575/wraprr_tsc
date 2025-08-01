import { sdk } from "@lib/config"
import { HttpTypes, StoreProduct } from "@medusajs/types"
import { cache } from "react"
import { getRegion } from "./regions"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { sortProducts } from "@lib/util/sort-products"

export const getProductsById = cache(async function ({
  ids,
  regionId,
}: {
  ids: string[]
  regionId: string
}) {
  return sdk.store.product
    .list(
      {
        id: ids,
        region_id: regionId,
        fields: "*variants.calculated_price,+variants.inventory_quantity",
      },
      { next: { tags: ["products"] } }
    )
    .then(({ products }) => products)
})

export const getProductByHandle = cache(async function (
  handle: string,
  regionId: string
) {
  return sdk.store.product
    .list(
      {
        handle,
        region_id: regionId,
        fields:
          "*variants.calculated_price,+variants.inventory_quantity,*product_features",
      },
      { next: { tags: ["products"] } }
    )
    .then(({ products }) => products[0])
})

export const getProductsList = cache(async function ({
  pageParam = 1,
  queryParams,
  countryCode,
}: {
  pageParam?: number
  queryParams?: HttpTypes.FindParams &
    HttpTypes.StoreProductParams & { handle?: string }
  countryCode: string
}): Promise<{
  response: { products: HttpTypes.StoreProduct[]; count: number }
  nextPage: number | null
  queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductParams
}> {
  const limit = queryParams?.limit || 12
  const validPageParam = Math.max(pageParam, 1)
  const offset = (validPageParam - 1) * limit
  const region = await getRegion(countryCode)

  if (!region) {
    return {
      response: { products: [], count: 0 },
      nextPage: null,
    }
  }

  return sdk.store.product
    .list(
      {
        limit,
        offset,
        region_id: region.id,
        fields:
          "*variants.calculated_price,+variants.inventory_quantity,+metadata,+tags,*images,+images.url,*categories,*product_features",
        ...queryParams,
      },
      { next: { tags: ["products"] } }
    )
    .then(({ products, count }) => {
      const nextPage = count > offset + limit ? pageParam + 1 : null

      return {
        response: {
          products,
          count,
        },
        nextPage: nextPage,
        queryParams,
      }
    })
})

/**
 * This will fetch 100 products to the Next.js cache and sort them based on the sortBy parameter.
 * It will then return the paginated products based on the page and limit parameters.
 */
export const getProductsListWithSort = cache(async function ({
  page = 0,
  queryParams,
  sortBy = "created_at",
  countryCode,
}: {
  page?: number
  queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductParams
  sortBy?: SortOptions
  countryCode: string
}): Promise<{
  response: { products: HttpTypes.StoreProduct[]; count: number }
  nextPage: number | null
  queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductParams
}> {
  const limit = queryParams?.limit || 12

  const {
    response: { products, count },
  } = await getProductsList({
    pageParam: 0,
    queryParams: {
      ...queryParams,
      limit: 10000,
    },
    countryCode,
  })

  const sortedProducts = sortProducts(products, sortBy)

  const pageParam = (page - 1) * limit

  const nextPage = count > pageParam + limit ? pageParam + limit : null

  const paginatedProducts = sortedProducts.slice(pageParam, pageParam + limit)

  return {
    response: {
      products: paginatedProducts,
      count,
    },
    nextPage,
    queryParams,
  }
})

export const listProductsWithFilter = async ({
  categoryIds,
  queryParams,
  brandIds,
  typeIds,
}: {
  categoryIds?: string[]
  queryParams: any
  brandIds?: string[]
  typeIds?: string[]
}) => {
  const { page, limit, category_id, ...restQueryParams } = queryParams

  // Start building query parts manually
  const queryParts: string[] = []

  // Add basic parameters
  queryParts.push(`limit=${limit}`)

  queryParts.push(`category_id=${category_id}`)

  // Add brand IDs if present
  if (brandIds?.length) {
    brandIds.forEach((brandId) => {
      queryParts.push(`brand_ids[]=${brandId}`)
    })
  }

  // Add tag IDs if present
  if (typeIds?.length) {
    typeIds.forEach((typeId) => {
      queryParts.push(`type_ids[]=${typeId}`)
    })
  }

  // Handle option fields
  const optionFields = Object.entries(restQueryParams).map(([key, values]) => ({
    key,
    values: Array.isArray(values) ? values : [values],
  }))

  if (optionFields.length > 0) {
    const combinations = optionFields.reduce<string[][]>(
      (p, { values }) =>
        p.length === 0
          ? values.map((value) => [value])
          : p.flatMap((combo) => values.map((value) => [...combo, value])),
      []
    )

    combinations.forEach((combination) => {
      queryParts.push(`option_value[]=${JSON.stringify(combination)}`)
    })
  }

  // Join all parts with &
  const querystring = queryParts.join("&")

  return await sdk.client.fetch<
    Promise<{
      products: StoreProduct[]
      page: number
      limit: number
      count: number
    }>
  >(`store/filter/products?${querystring}`)
}

export const getProductTypes = cache(async function () {
  const product_types = sdk.client.fetch("/store/product-types")
  return product_types
})

export const getProductTypeByValue = cache(async function (value: string) {
  const typeIds = sdk.client.fetch(`/store/product-types?value=${value}`)
  return typeIds
})
