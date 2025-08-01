import { sdk } from "@lib/config"
import { cache } from "react"

export const listCategories = cache(async (query?: Record<string, any>) => {
  const limit = query?.limit || 100
  return sdk.store.category
    .list(
      {
        fields:
          "*category_children, *products, *parent_category, *parent_category.parent_category, *category_details, *category_children.category_details",
        limit,
        ...query,
      },
      { next: { tags: ["categories"] } }
    )
    .then(({ product_categories }) => product_categories)
})

export const getCategoriesList = cache(async function (
  offset: number = 0,
  limit: number = 100
) {
  return sdk.store.category.list(
    // TODO: Look into fixing the type
    // @ts-ignore
    { limit, offset },
    { next: { tags: ["categories"] } }
  )
})

export const getCategoryByHandle = cache(async function (
  categoryHandle: string[] | string
) {
  // Ensure categoryHandle is always an array
  const handleArray = Array.isArray(categoryHandle)
    ? categoryHandle
    : [categoryHandle]

  const handle = `${handleArray.join("/")}`

  return sdk.store.category
    .list(
      // TODO: Look into fixing the type
      // @ts-ignore
      {
        fields: "*category_children, *products, +product_categories",
        handle,
      },
      { next: { tags: ["categories"] } }
    )
    .then(({ product_categories }) => product_categories)
})
