import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"
import React from "react"
import { isEqual } from "lodash"
import ProductPrice from "../product-price"
import { optionsAsKeymap } from "@lib/util/get-cheapest-price-perUnit"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  disabled: boolean
  "data-testid"?: string
  options: Record<string, string | undefined>
  product: HttpTypes.StoreProduct
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  "data-testid": dataTestId,
  disabled,
  product,
  options,
}) => {
  const filteredOptions = option.values?.map((v) => v.value)

  const sortedOptions = React.useMemo(() => {
    if (!filteredOptions) return []

    return [...filteredOptions].sort((a, b) => {
      const isSizeDimension = filteredOptions.some((opt) => opt?.includes("x"))

      if (isSizeDimension) {
        const getFirstNumber = (str: string) => {
          const match = str.match(/^(\d+)/)
          return match ? parseInt(match[1]) : 0
        }
        return getFirstNumber(a || "") - getFirstNumber(b || "")
      } else {
        const numA = parseInt(a || "0")
        const numB = parseInt(b || "0")
        return numA - numB
      }
    })
  }, [filteredOptions])

  const getCurrentVariant = (val: string) => {
    return product.variants?.find((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, { ...options, quantity: val })
    })
  }

  return (
    <div className="flex flex-col gap-y-3">
      <span className="text-sm">{title}</span>
      <div className="flex flex-col" data-testid={dataTestId}>
        {sortedOptions?.map((v, idx) => {
          const isLast = idx === sortedOptions.length - 1

          return (
            <button
              onClick={() => updateOption(option.title ?? "", v ?? "")}
              key={v}
              className={clx(
                "border-black bg-white border border-b-0 text-small-regular h-12 p-2 flex-1 cursor-pointer text-start px-4 flex items-center justify-between",
                {
                  "border-black bg-[#F4F0E6]": v === current,
                  "hover:shadow-elevation-card-rest transition-shadow ease-in-out duration-150":
                    v !== current,
                  "border-b": isLast,
                }
              )}
              disabled={disabled}
              data-testid="option-button"
            >
              <span className="text-sm">{v}</span>
              {title.toLowerCase() === "quantity".toLowerCase() && (
                <>
                  <ProductPrice
                    product={product}
                    variant={getCurrentVariant(v)}
                    optionValue={v}
                  />
                </>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default OptionSelect
