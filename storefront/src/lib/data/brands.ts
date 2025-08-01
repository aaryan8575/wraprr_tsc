import { sdk } from "@lib/config"
import { cache } from "react"

export const getProductBrands = cache(async function () {
  const product_brand = sdk.client.fetch("/store/brand")
  return product_brand
})
