import { getProductPrice } from "@lib/util/get-product-price"
import ProductPrice from "@modules/products/components/product-price"
import Image from "next/image"
import Link from "next/link"
import { cn } from "src/utilities/ui"
import { StoreProduct } from "@medusajs/types"
import productByHandle from "@lib/payload/productByHandle"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { isEqual } from "lodash"
import { convertToLocale } from "@lib/util/money"
import {
  getCheapestPricePerUnit,
  optionsAsKeymap,
} from "@lib/util/get-cheapest-price-perUnit"

type Props = {
  product: StoreProduct
  titleAlign?: "center" | "left"
  index?: number
  slider?: boolean
}

const ProductCard = async ({
  product,
  titleAlign = "center",
  slider,
}: Props) => {
  const { cheapestPrice } = getProductPrice({ product })

  const isDefaultImage = !(product?.thumbnail || product?.images?.[0]?.url)
  const payloadProducts = await productByHandle({
    product_handle: product?.handle,
  })

  const cheapestPricePerUnit = getCheapestPricePerUnit(product)

  const getCurrentVariant = (val: any) => {
    return product.variants?.find((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, { quantity: val.value })
    })
  }

  return (
    <LocalizedClientLink href={`/shop/${product.handle}`}>
      <div className="divide-y divide-black flex flex-col h-full">
        <div className="relative aspect-square w-full flex items-center justify-center">
          {isDefaultImage ? (
            <Image
              src="/images/default_image.png"
              alt="image"
              title="product model image"
              width={200}
              height={200}
              className="object-contain"
              style={{ maxWidth: 80, maxHeight: 80 }}
            />
          ) : (
            <Image
              src={product?.thumbnail || product?.images?.[0]?.url || ""}
              alt="image"
              title="product model image"
              fill
              className="object-cover"
            />
          )}
          {typeof payloadProducts?.product_tag === "object" &&
            payloadProducts?.product_tag?.product_tag_name && (
              <div className="absolute top-2 right-2 bg-white px-2 py-1">
                <p className="text-black text-caption font-dm">
                  {/* {isNew ? "New" : "New"} */}
                  {payloadProducts.product_tag.product_tag_name}
                </p>
              </div>
            )}
        </div>

        <p
          className={cn(
            "text-heading5 font-caslon py-1 flex flex-1 justify-center px-2",
            {
              ["justify-start pl-3"]: titleAlign === "left",
              ["text-sm text-center"]: slider,
            }
          )}
        >
          {product?.title}
        </p>
        <div
          className={cn(
            "text-body py-2 font-dm",
            titleAlign === "left" ? "text-left pl-3" : "text-center",
            slider && "py-1 text-caption"
          )}
        >
          {slider ? (
            <span>Continue</span>
          ) : (
            <>
              {product?.options?.some(
                (opt) => opt.title?.toLowerCase() === "quantity"
              ) ? (
                <>
                  {cheapestPricePerUnit ? (
                    <div>
                      <span className="text-gray">from</span>{" "}
                      {convertToLocale({
                        amount: cheapestPricePerUnit.pricePerUnit,
                        currency_code:
                          cheapestPricePerUnit.variant.calculated_price
                            ?.currency_code || "usd",
                      })}
                      <span className="text-gray">/unit</span>
                    </div>
                  ) : (
                    <>
                      {product.options
                        .filter(
                          (opt) => opt.title?.toLowerCase() === "quantity"
                        )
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
                <>
                  <span className="text-gray">from</span>{" "}
                  {cheapestPrice?.calculated_price ||
                    `${cheapestPrice?.currency_code || "$"}0.00`}{" "}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </LocalizedClientLink>
  )
}

export default ProductCard
