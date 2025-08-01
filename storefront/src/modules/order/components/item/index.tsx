import { HttpTypes } from "@medusajs/types"
import { Table, Text } from "@medusajs/ui"

import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import Thumbnail from "@modules/products/components/thumbnail"
import Image from "next/image"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem | HttpTypes.StoreOrderLineItem
}

const Item = ({ item }: ItemProps) => {
  return (
    <div
      className="w-full flex gap-4  justify-between"
      data-testid="product-row"
    >
      <div className="flex max-sm:flex-col items-center gap-4">
        <div className="relative aspect-[4/3] w-28">
          <Image
            src={item.thumbnail || ""}
            alt={item.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="text-left">
          <p
            className="line-clamp-2 font-dm text-body"
            data-testid="product-name"
          >
            {item.title}
          </p>
          {item.variant && (
            <LineItemOptions
              variant={item.variant}
              data-testid="product-variant"
            />
          )}
        </div>
      </div>

      <div className="flex flex-col justify-center max-sm:justify-end">
        <span className="flex gap-x-1 ">
          <Text className="text-ui-fg-muted">
            <span data-testid="product-quantity">{item.quantity}</span>x{" "}
          </Text>
          <LineItemUnitPrice item={item} style="tight" />
        </span>

        <LineItemPrice item={item} style="tight" />
      </div>
    </div>
  )
}

export default Item
