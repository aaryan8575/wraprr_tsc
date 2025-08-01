"use client"

import { Table, Text, clx } from "@medusajs/ui"

import { updateLineItem } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import CartItemSelect from "@modules/cart/components/cart-item-select"
import ErrorMessage from "@modules/checkout/components/error-message"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Spinner from "@modules/common/icons/spinner"
import Thumbnail from "@modules/products/components/thumbnail"
import { useState } from "react"
import Image from "next/image"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem
  type?: "full" | "preview"
}

const Item = ({ item, type = "full" }: ItemProps) => {
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { handle } = item.variant?.product ?? {}

  const changeQuantity = async (quantity: number) => {
    setError(null)
    setUpdating(true)

    const message = await updateLineItem({
      lineId: item.id,
      quantity,
    })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setUpdating(false)
      })
  }

  // TODO: Update this to grab the actual max inventory
  const maxQtyFromInventory = 10
  const maxQuantity = item.variant?.manage_inventory ? 10 : maxQtyFromInventory
  const initialImage =
    item.variant?.product?.thumbnail ?? item.variant?.product?.images?.[0]?.url

  return (
    <div
      className="w-full flex gap-2 justify-between"
      data-testid="product-row"
    >
      <div className="flex gap-2 sm:gap-4 sm:items-center">
        <LocalizedClientLink
          href={`/products/${handle}`}
          className="relative aspect-[4/3] w-20 sm:w-28"
        >
          <Image
            src={`${initialImage}`}
            alt={`${item?.product_title}`}
            fill
            className="object-cover"
          />
        </LocalizedClientLink>
        <div className="text-left text-wrap">
          <Text
            className="font-dm font-bold text-black line-clamp-2"
            data-testid="product-title"
          >
            {item.product_title}
          </Text>
          <LineItemOptions
            variant={item.variant}
            data-testid="product-variant"
          />
          <Text className="text-black font-dm">Quantity: {item.quantity}</Text>
        </div>
      </div>

      {type === "full" && (
        <div>
          <div className="flex gap-2 items-center w-28">
            <DeleteButton id={item.id} data-testid="product-delete-button" />
            <CartItemSelect
              value={item.quantity}
              onChange={(value) => changeQuantity(parseInt(value.target.value))}
              className="w-14 h-10 p-4"
              data-testid="product-select-button"
            >
              {/* TODO: Update this with the v2 way of managing inventory */}
              {Array.from(
                {
                  length: Math.min(maxQuantity, 10),
                },
                (_, i) => (
                  <option value={i + 1} key={i}>
                    {i + 1}
                  </option>
                )
              )}

              {/* <option value={1} key={1}>
                1
              </option> */}
            </CartItemSelect>
            {updating && <Spinner />}
          </div>
          <ErrorMessage error={error} data-testid="product-error-message" />
        </div>
      )}

      {type === "full" && (
        <div className="hidden small:table-cell">
          <LineItemUnitPrice item={item} style="tight" />
        </div>
      )}

      <div className="!pr-0">
        <span
          className={clx("!pr-0 py-3", {
            "flex flex-col items-end h-full justify-end": type === "preview",
          })}
        >
          {/* {type === "preview" && (
            <span className="flex gap-x-1 ">
              <Text className="text-ui-fg-muted">{item.quantity}x </Text>
              <LineItemUnitPrice item={item} style="tight" />
            </span>
          )} */}
          <LineItemPrice item={item} style="tight" />
        </span>
      </div>
    </div>
  )
}

export default Item
