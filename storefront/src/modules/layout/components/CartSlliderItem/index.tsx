import { HttpTypes } from "@medusajs/types"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import UpdateButton from "@modules/common/components/update-button"
import Image from "next/image"
import React from "react"
import { Button } from "src/components/ui/button"

type Props = {
  item: HttpTypes.StoreCartLineItem
}

const CartSliderItem = ({ item }: Props) => {
  return (
    <div className="grid grid-cols-[30%_1fr] gap-x-4" data-testid="cart-item">
      {/* <pre>{JSON.stringify(item, null, 2)}</pre> */}
      <LocalizedClientLink
        href={`/products/${item.variant?.product?.handle}`}
        className="relative w-full aspect-[4/3]"
      >
        <Image
          src={
            item?.thumbnail ||
            item.variant?.product?.thumbnail ||
            item.variant?.product?.images?.[0]?.url ||
            ""
          }
          alt={item.title}
          fill
          className="object-cover"
        />
      </LocalizedClientLink>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col overflow-ellipsis whitespace-nowrap">
          <h3 className="text-body overflow-hidden font-dm">
            <LocalizedClientLink
              href={`/products/${item.variant?.product?.handle}`}
              className="line-clamp-1"
              data-testid="product-link"
            >
              {item.title}
            </LocalizedClientLink>
          </h3>
          <span
            data-testid="cart-item-quantity"
            data-value={item.quantity}
            className="text-sm font-dm flex flex-wrap gap-1 text-wrap"
          >
            {` Quantity: ${item.quantity}x = `}{" "}
            <LineItemPrice item={item} style="tight" />
          </span>
          <LineItemOptions
            variant={item.variant}
            data-testid="cart-item-variant"
            data-value={item.variant}
            className="text-body"
          />
        </div>
        <div className="flex border border-black divide-x divide-black">
          <Button
            variant={"outline"}
            className="flex-1 !px-0 hover:bg-black border-none"
          >
            EDIT
          </Button>
          {/* <Button
            variant={"outline"}
            className="flex-1 !px-0 hover:bg-black border-none"
          >
            REMOVE
          </Button> */}
          {/* <UpdateButton item={item} /> */}
          <DeleteButton
            id={item.id}
            type="button"
            className="flex-1"
            data-testid="cart-item-remove-button"
          >
            REMOVE
          </DeleteButton>
        </div>
      </div>
    </div>
  )
}

export default CartSliderItem
