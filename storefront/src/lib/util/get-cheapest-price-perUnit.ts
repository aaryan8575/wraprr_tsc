import { StoreProduct } from "@medusajs/types"

export const getCheapestPricePerUnit = (product: StoreProduct) => {
  if (!product.variants || product.variants.length === 0) {
    return null
  }

  let cheapestPricePerUnit = Infinity
  let cheapestVariant = null

  for (const variant of product.variants) {
    if (!variant.calculated_price?.calculated_amount) continue

    // Find quantity option for this variant
    const quantityOption = variant.options?.find(
      (opt) => opt.option?.title?.toLowerCase() === "quantity"
    )

    if (quantityOption?.value) {
      const quantity = parseInt(quantityOption.value)
      if (quantity > 0) {
        const pricePerUnit =
          variant.calculated_price.calculated_amount / quantity

        if (pricePerUnit < cheapestPricePerUnit) {
          cheapestPricePerUnit = pricePerUnit
          cheapestVariant = variant
        }
      }
    }
  }

  return cheapestVariant
    ? {
        pricePerUnit: cheapestPricePerUnit,
        variant: cheapestVariant,
        quantity: cheapestVariant.options?.find(
          (opt) => opt.option?.title?.toLowerCase() === "quantity"
        )?.value,
      }
    : null
}

export const optionsAsKeymap = (variantOptions: any) => {
  return variantOptions?.reduce(
    (acc: Record<string, string | undefined>, varopt: any) => {
      if (
        varopt.option &&
        varopt.value !== null &&
        varopt.value !== undefined
      ) {
        acc[varopt.option.title] = varopt.value
      }
      return acc
    },
    {}
  )
}
