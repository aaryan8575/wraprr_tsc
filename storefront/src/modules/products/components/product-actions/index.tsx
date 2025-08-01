"use client"

import { isEqual } from "lodash"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"

import { useIntersection } from "@lib/hooks/use-in-view"
import Divider from "@modules/common/components/divider"
import OptionSelect from "@modules/products/components/product-actions/option-select"

import MobileActions from "./mobile-actions"
import ProductPrice from "../product-price"
import { addToCart } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import { Button } from "src/components/ui/button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { DEFAULT_REGION } from "@lib/util/constant"

type ProductActionsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  disabled?: boolean
}

const optionsAsKeymap = (variantOptions: any) => {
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

export default function ProductActions({
  product,
  region,
  disabled,
}: ProductActionsProps) {
  const [options, setOptions] = useState<Record<string, string | undefined>>({})
  const [isAdding, setIsAdding] = useState(false)
  const countryCode = DEFAULT_REGION
  const router = useRouter()
  // If there is only 1 variant, preselect the options
  useEffect(() => {
    if (product.variants?.length === 1) {
      const variantOptions = optionsAsKeymap(product.variants[0].options)
      setOptions(variantOptions ?? {})
    }
  }, [product.variants])

  // NEW: Set default option for each product option if not already set
  useEffect(() => {
    if ((product.variants?.length ?? 0) > 1 && product.options) {
      setOptions((prev) => {
        const updated = { ...prev }
        let changed = false
        for (const option of product.options ?? []) {
          const title = option.title ?? ""
          if (!updated[title] && option.values && option.values.length > 0) {
            updated[title] = option.values[0].value
            changed = true
          }
        }
        return changed ? updated : prev
      })
    }
  }, [product.options, product.variants])

  const selectedVariant = useMemo(() => {
    if (!product.variants || product.variants.length === 0) {
      return
    }

    return product.variants.find((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  // update the options when a variant is selected
  const setOptionValue = (title: string, value: string) => {
    setOptions((prev) => ({
      ...prev,
      [title]: value,
    }))
  }

  // check if the selected variant is in stock
  const inStock = useMemo(() => {
    // If we don't manage inventory, we can always add to cart
    if (selectedVariant && !selectedVariant.manage_inventory) {
      return true
    }

    // If we allow back orders on the variant, we can add to cart
    if (selectedVariant?.allow_backorder) {
      return true
    }

    // If there is inventory available, we can add to cart
    if (
      selectedVariant?.manage_inventory &&
      (selectedVariant?.inventory_quantity || 0) > 0
    ) {
      return true
    }

    // Otherwise, we can't add to cart
    return false
  }, [selectedVariant])

  const actionsRef = useRef<HTMLDivElement>(null)

  const inView = useIntersection(actionsRef, "0px")

  // add the selected variant to the cart
  const handleAddToCart = async (quantity?: string) => {
    if (!selectedVariant?.id) return null

    setIsAdding(true)

    await addToCart({
      variantId: selectedVariant.id,
      quantity: Number(quantity),
      countryCode,
    })

    setIsAdding(false)
  }

  // BUY NOW: add to cart and redirect to checkout
  const handleBuyNow = async () => {
    if (!selectedVariant?.id) return null

    setIsAdding(true)

    await addToCart({
      variantId: selectedVariant.id,
      quantity: 1,
      countryCode,
    })

    setIsAdding(false)
    router.push("/checkout?step=address")
  }

  return (
    <>
      <div
        className="flex flex-1 justify-between h-full flex-col small:sticky small:top-48 small:py-0 small:max-w-[300px] w-full"
        ref={actionsRef}
      >
        <div className="px-6 py-4 h-full">
          {(product.variants?.length ?? 0) > 1 && (
            <div className="flex flex-col gap-y-4">
              {(product.options || [])
                .slice()
                .sort((a, b) => {
                  const isAQuantity =
                    (a.title || "").toLowerCase() === "quantity"
                  const isBQuantity =
                    (b.title || "").toLowerCase() === "quantity"
                  if (isAQuantity && !isBQuantity) return 1
                  if (!isAQuantity && isBQuantity) return -1
                  return 0
                })
                .map((option) => {
                  return (
                    <div key={option.id}>
                      <OptionSelect
                        option={option}
                        current={options[option.title ?? ""]}
                        updateOption={setOptionValue}
                        title={option.title ?? ""}
                        data-testid="product-options"
                        disabled={!!disabled || isAdding}
                        product={product}
                        options={options}
                      />
                    </div>
                  )
                })}
            </div>
          )}
        </div>

        <div className="flex border-t border-black">
          <Button
            onClick={handleBuyNow}
            disabled={!inStock || !selectedVariant || !!disabled || isAdding}
            variant={"default"}
            className="w-full h-10 rounded-none border-r border-black bg-white text-black cursor-pointer hover:bg-white flex-1"
            data-testid="add-product-button"
          >
            {!selectedVariant
              ? "Select variant"
              : !inStock
              ? "Out of stock"
              : " BUY NOW"}
          </Button>
          <Button
            onClick={() => handleAddToCart("1")}
            disabled={!inStock || !selectedVariant || !!disabled || isAdding}
            variant={"default"}
            className="w-full h-10 rounded-none bg-secondary cursor-pointer hover:bg-secondary flex-1"
            data-testid="add-product-button"
          >
            {!selectedVariant
              ? "Select variant"
              : !inStock
              ? "Out of stock"
              : "ADD TO CART"}
          </Button>
        </div>
        {/* <MobileActions
          product={product}
          variant={selectedVariant}
          options={options}
          updateOptions={setOptionValue}
          inStock={inStock}
          handleAddToCart={handleAddToCart}
          isAdding={isAdding}
          show={!inView}
          optionsDisabled={!!disabled || isAdding}
        /> */}
      </div>
    </>
  )
}
