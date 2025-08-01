import { Button } from "@medusajs/ui"
import { useMemo } from "react"

import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { formatDateTime } from "@lib/util/format-date"
import MoreIcon from "../../../../../public/icons/more.svg"
import DownloadIcon from "../../../../../public/icons/download.svg"
import { generateInvoice } from "@lib/data/orders"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  const numberOfProducts = useMemo(() => {
    return order.items?.length ?? 0
  }, [order])

  const statusMap: { [key: string]: string } = {
    not_fulfilled: "Order Placed",
    fulfilled: "Ready to Ship",
    shipped: "On the way",
    delivered: "Delivered",
  }

  const activeStatus = statusMap[order.fulfillment_status] || "Status Unknown"

  const viewInvoice = async () => {
    try {
      const invoice = await generateInvoice(order.id)

      if (!(invoice as any).buffer) {
        alert("Invoice is not yet generated. Please try again later.")
        return
      }

      const bufferData = (invoice as any).buffer.data
      const uint8Array = new Uint8Array(bufferData)
      const blob = new Blob([uint8Array], { type: "application/pdf" })

      const url = URL.createObjectURL(blob)

      const a = document.createElement("a")
      a.href = url
      a.download = `invoice-${order.id}.pdf`
      document.body.appendChild(a)
      a.click()

      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      alert("Failed to view invoice. Please try again.")
    }
  }

  return (
    <div className="bg-white flex flex-col" data-testid="order-card">
      <div className="flex items-center border-b pb-4 justify-between">
        <div className="flex flex-col">
          <div className="">
            <span
              data-testid="order-display-id"
              className="font-dm text-lg text-black"
            >
              {order.display_id}
            </span>
          </div>
          <div className="lg:divide-x lg:divide-gray-200 font-dm text-sm text-gray font-normal flex flex-col lg:flex-row">
            <span className="pr-2">{`${numberOfLines} ${
              numberOfLines > 1 ? "Products" : "Product"
            }`}</span>
            {(order.customer?.first_name ||
              order.shipping_address?.first_name) && (
              <span className="lg:px-2" data-testid="order-amount">
                By{" "}
                {order.customer?.first_name ||
                  order.shipping_address?.first_name}{" "}
                {order.customer?.last_name || order.shipping_address?.last_name}
              </span>
            )}
            <span className="lg:px-2" data-testid="order-created-at">
              {formatDateTime(order.created_at)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="secondary"
            className="rounded-none border border-black hidden lg:flex"
            onClick={viewInvoice}
          >
            <DownloadIcon />
            DOWNLOAD INVOICE
          </Button>
          <Button
            variant="secondary"
            className="rounded-none border border-black lg:hidden"
          >
            <DownloadIcon />
            INVOICE
          </Button>
          <Button
            variant="secondary"
            className="rounded-none border border-black"
          >
            <MoreIcon />
          </Button>
        </div>
      </div>
      <div className="flex border-b py-4 gap-7">
        <div className="flex flex-col gap-1">
          <span className="text-gray font-dm text-sm font-medium">Status:</span>
          <span className="text-gray font-dm text-sm font-medium">
            Payment Status:
          </span>
          <span className="text-gray font-dm text-sm font-medium">
            Date of Delivery:
          </span>
          <span className="text-gray font-dm text-sm font-medium">
            Delivery to:{" "}
          </span>
          <span className="font-dm text-sm font-medium">Total: </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-dm text-sm font-medium text-secondary">
            {activeStatus}
          </span>
          <span className="font-dm text-sm font-medium capitalize">
            {order.payment_status}
          </span>
          <span className="font-dm text-sm font-medium">
            Fri, July 04, 2025
          </span>
          <span className="font-dm text-sm font-medium">
            {order.customer?.first_name || order.shipping_address?.first_name}{" "}
            {order.customer?.last_name || order.shipping_address?.last_name}
            {", "}
            {order.shipping_address?.address_1 || ""}{" "}
            {order.shipping_address?.address_2 || ""}
            {order.shipping_address?.city || ""}
            {order?.shipping_address?.country}
          </span>
          <span className="font-dm text-sm font-medium">
            {order.currency_code.toUpperCase()} {order.total.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 my-4">
        {order.items?.slice(0, 4).map((i) => {
          return (
            <div key={i.id} className="flex gap-4" data-testid="order-item">
              <Thumbnail
                thumbnail={i.thumbnail}
                className="rounded-none"
                isCustom
              />
              <div className="flex flex-col flex-1 text-small-regular">
                <span
                  className="text-sm font-bold line-clamp-2"
                  data-testid="item-title"
                >
                  {i.title}
                </span>
                <span className="text-gray font-dm text-sm">
                  Quantity: {i.quantity}x = {order.currency_code.toUpperCase()}{" "}
                  {i.total}
                </span>
                <span>
                  {i.variant?.options?.map((option) => {
                    return (
                      <span
                        key={option.id}
                        className="text-gray font-dm text-sm line-clamp-1"
                      >
                        <span>{option?.option?.title}:</span>{" "}
                        <span>{option.value}</span>
                      </span>
                    )
                  })}
                </span>
              </div>
            </div>
          )
        })}
      </div>
      <div className="flex flex-1 items-end gap-4 justify-end mt-7">
        {numberOfProducts > 4 && (
          <div className="w-full h-full flex flex-1 flex-col items-end justify-end">
            <span className="text-body font-dm underline p-1 px-2">
              + {numberOfLines - 5} more
            </span>
          </div>
        )}
        <LocalizedClientLink href={`/account/orders/details/${order.id}`}>
          <Button
            data-testid="order-details-link"
            variant="secondary"
            className="border border-black rounded-none"
          >
            See details
          </Button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default OrderCard
