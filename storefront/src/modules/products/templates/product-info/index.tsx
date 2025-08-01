import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import StarIcon from "../../../../../public/icons/star.svg"
import VanIcon from "../../../../../public/icons/van.svg"
import LeafIcon from "../../../../../public/icons/leaf.svg"
import { Suspense } from "react"
import ProductActions from "@modules/products/components/product-actions"
import ProductActionsWrapper from "../product-actions-wrapper"
import Image from "next/image"
import {
  getCheapestPricePerUnit,
  optionsAsKeymap,
} from "@lib/util/get-cheapest-price-perUnit"
import { convertToLocale } from "@lib/util/money"
import ProductPrice from "@modules/products/components/product-price"
import { isEqual } from "lodash"

type ProductFeature = {
  id: string
  name: string
  icon: string
}

type ProductInfoProps = {
  product: HttpTypes.StoreProduct & {
    product_features?: ProductFeature[]
  }
  region: HttpTypes.StoreRegion
}

const ProductInfo = ({ product, region }: ProductInfoProps) => {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  const cheapestPricePerUnit = getCheapestPricePerUnit(product)

  const getCurrentVariant = (val: any) => {
    return product.variants?.find((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, { quantity: val.value })
    })
  }

  return (
    <div
      id="product-info"
      className="divide-y divide-black flex flex-col flex-1"
    >
      <div className="flex flex-col p-6">
        {product?.collection && (
          <LocalizedClientLink
            href={`/collections/${product?.collection?.handle}`}
            className="text-medium text-ui-fg-muted hover:text-ui-fg-subtle"
          >
            {product?.collection?.title}
          </LocalizedClientLink>
        )}
        <h3
          className="text-3xl leading-10 text-ui-fg-base"
          data-testid="product-title"
        >
          {product.title}
        </h3>
        <>
          {product?.options?.some(
            (opt) => opt.title?.toLowerCase() === "quantity"
          ) ? (
            <>
              {cheapestPricePerUnit ? (
                <h3 className="text-heading3 text-secondary font-medium">
                  <span className="text-black">from</span>{" "}
                  {convertToLocale({
                    amount: cheapestPricePerUnit.pricePerUnit,
                    currency_code:
                      cheapestPricePerUnit.variant.calculated_price
                        ?.currency_code || "usd",
                  })}
                  <span className="text-black">/unit</span>
                </h3>
              ) : (
                <>
                  {product.options
                    .filter((opt) => opt.title?.toLowerCase() === "quantity")
                    .map((opt) =>
                      opt.values?.map((val) => {
                        return (
                          <ProductPrice
                            key={val.id}
                            product={product}
                            variant={getCurrentVariant(val)}
                            optionValue={val.value}
                          />
                        )
                      })
                    )}
                </>
              )}
            </>
          ) : (
            <h3 className="text-heading3 text-secondary font-medium">
              <span className="text-black">from</span>{" "}
              {cheapestPrice?.calculated_price ||
                `${cheapestPrice?.currency_code || "$"}0.00`}{" "}
            </h3>
          )}
        </>
      </div>
      <div className="p-6 font-light flex items-center gap-2">
        <StarIcon />
        4.2/5 <span className="text-ui-fg-subtle"> Rating on G2</span>
      </div>

      {(product.description ||
        (product.product_features && product.product_features.length > 0)) && (
        <div className="p-6 flex flex-col gap-4">
          {product.description && (
            <Text
              className="font-light text-ui-fg-subtle whitespace-pre-line"
              data-testid="product-description"
            >
              {product?.description}
            </Text>
          )}
          {product?.product_features &&
            product?.product_features.length > 0 && (
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {product?.product_features?.map((feature) => {
                  return (
                    <div
                      key={feature?.id}
                      className="bg-[#F4F0E6] py-1 px-2 font-light flex gap-1"
                    >
                      <Image
                        src={feature?.icon}
                        alt={feature?.name}
                        height={20}
                        width={20}
                      />
                      <p key={feature?.id} className="font-dm">
                        {feature?.name}
                      </p>
                    </div>
                  )
                })}
              </div>
            )}
        </div>
      )}

      <div className="p-6">
        <div className="mb-2 font-normal text-lg">Estimated Arrival:</div>
        <div className="flex items-center justify-between border border-black p-4 bg-white">
          <div className="flex items-center gap-3">
            <VanIcon />
            <span className="text-md">
              Standard: <span className="font-medium">Apr 16 – Apr 26</span>
            </span>
          </div>
          <LeafIcon />
        </div>
      </div>

      {/* <div className="flex flex-1 justify-between h-full flex-col small:sticky small:top-48 small:py-0 small:max-w-[300px] w-full gap-y-12"> */}
      <Suspense
        fallback={
          <ProductActions disabled={true} product={product} region={region} />
        }
      >
        <ProductActionsWrapper id={product.id} region={region} />
      </Suspense>
      {/* </div> */}
    </div>
  )
}

export default ProductInfo
