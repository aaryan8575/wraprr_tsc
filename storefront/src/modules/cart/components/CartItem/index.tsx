"use client"

import { Table, Text, clx } from "@medusajs/ui"

import { updateLineItem } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import CartItemSelect from "@modules/cart/components/cart-item-select"
import ErrorMessage from "@modules/checkout/components/error-message"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Spinner from "@modules/common/icons/spinner"
import Thumbnail from "@modules/products/components/thumbnail"
import { useState } from "react"
import Image from "next/image"
import LineItemPrice from "@modules/common/components/line-item-price"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem
  type?: "full" | "preview"
}

const CartItem = ({ item, type = "full" }: ItemProps) => {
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
    <div className="sm:grid sm:grid-cols-[50%_1fr_1fr] gap-3 sm:gap-4">
      <div className="flex gap-4 sm:items-center max-sm:flex-col">
        <div className="flex gap-2 sm:gap-4 justify-between items-center max-sm:grid max-sm:grid-cols-[1fr_1fr_1fr]">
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
          <div className="flex items-center justify-center sm:hidden">
            {updating ? (
              <div className="p-4 border border-gray/50">
                <Spinner />
              </div>
            ) : (
              <>
                <CartItemSelect
                  value={item.quantity}
                  onChange={(value) =>
                    changeQuantity(parseInt(value.target.value))
                  }
                  className="w-8 h-[33px]  bg-[#F0E9DB] rounded-none border-gray/50"
                  data-testid="product-select-button"
                >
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
                <DeleteButton
                  id={item.id}
                  data-testid="product-delete-button"
                  className="border border-l-0 px-1 sm:px-2 py-2 sm:py-3"
                  type="icon"
                />
              </>
            )}
          </div>
          <div className="text-end self-center sm:hidden">
            <LineItemPrice item={item} style="tight" />
          </div>
        </div>
        <div className="text-left max-sm:max-w-[30%]">
          <p
            className="text-body font-dm font-bold line-clamp-2 flex-wrap"
            data-testid="product-title"
          >
            {item.product_title}
          </p>
          <LineItemOptions
            variant={item.variant}
            data-testid="product-variant"
          />
        </div>
      </div>
      <div className="flex items-center justify-center max-sm:hidden">
        {updating ? (
          <div className="p-4 border border-gray/50">
            <Spinner />
          </div>
        ) : (
          <>
            <CartItemSelect
              value={item.quantity}
              onChange={(value) => changeQuantity(parseInt(value.target.value))}
              className="w-14 h-[41px] bg-[#F0E9DB] rounded-none border-gray/50"
              data-testid="product-select-button"
            >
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
            <DeleteButton
              id={item.id}
              data-testid="product-delete-button"
              className="border border-l-0 px-2 py-2 sm:py-3"
              type="icon"
            />
          </>
        )}
      </div>
      <div className="text-end self-center max-sm:hidden">
        <LineItemPrice item={item} style="tight" />
      </div>
    </div>
  )
}

export default CartItem

{
  /* <Table.Row className="w-full" data-testid="product-row">
<Table.Cell className="!pl-0 p-4 w-24">
  <LocalizedClientLink
    href={`/products/${handle}`}
    className={clx("flex", {
      "w-16": type === "preview",
      "small:w-24 w-12": type === "full",
    })}
  >
    <Thumbnail
      thumbnail={item.variant?.product?.thumbnail}
      images={item.variant?.product?.images}
      size="square"
    />
  </LocalizedClientLink>
</Table.Cell>

<Table.Cell className="text-left">
  <Text
    className="txt-medium-plus text-ui-fg-base"
    data-testid="product-title"
  >
    {item.product_title}
  </Text>
  <LineItemOptions variant={item.variant} data-testid="product-variant" />
</Table.Cell>

{type === "full" && (
  <Table.Cell>
    <div className="flex gap-2 items-center w-28">
      <DeleteButton id={item.id} data-testid="product-delete-button" />
      <CartItemSelect
        value={item.quantity}
        onChange={(value) => changeQuantity(parseInt(value.target.value))}
        className="w-14 h-10 p-4"
        data-testid="product-select-button"
      >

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

        <option value={1} key={1}>
          1
        </option>
      </CartItemSelect>
      {updating && <Spinner />}
    </div>
    <ErrorMessage error={error} data-testid="product-error-message" />
  </Table.Cell>
)}

{type === "full" && (
  <Table.Cell className="hidden small:table-cell">
    <LineItemUnitPrice item={item} style="tight" />
  </Table.Cell>
)}

<Table.Cell className="!pr-0">
  <span
    className={clx("!pr-0", {
      "flex flex-col items-end h-full justify-center": type === "preview",
    })}
  >
    {type === "preview" && (
      <span className="flex gap-x-1 ">
        <Text className="text-ui-fg-muted">{item.quantity}x </Text>
        <LineItemUnitPrice item={item} style="tight" />
      </span>
    )}
    <LineItemPrice item={item} style="tight" />
  </span>
</Table.Cell>
</Table.Row> */
}
