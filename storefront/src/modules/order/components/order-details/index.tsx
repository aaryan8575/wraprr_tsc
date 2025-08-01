import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
}

const OrderDetails = ({ order, showStatus }: OrderDetailsProps) => {
  const formatStatus = (str: string) => {
    const formatted = str.split("_").join(" ")

    return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
  }

  return (
    <div>
      <p className="text-body font-normal text-black/50 font-dm">
        We have sent the order confirmation details to{" "}
        <span
          className="text-body font-dm font-semibold"
          data-testid="order-email"
        >
          {order.email}
        </span>
        .
      </p>
      <p className="text-body font-normal text-black/50 font-dm">
        Order date:{" "}
        <span data-testid="order-date">
          {new Date(order.created_at).toDateString()}
        </span>
      </p>
      <p className="text-body font-normal text-black/50 font-dm">
        Order number: <span data-testid="order-id">{order.display_id}</span>
      </p>

      {showStatus && (
        <div className="flex items-center text-compact-small gap-x-4 mt-4">
          <Text>
            Order status:{" "}
            <span className="text-ui-fg-subtle " data-testid="order-status">
              {/* TODO: Check where the statuses should come from */}
              {/* {formatStatus(order.fulfillment_status)} */}
            </span>
          </Text>
          <Text>
            Payment status:{" "}
            <span
              className="text-ui-fg-subtle "
              sata-testid="order-payment-status"
            >
              {/* {formatStatus(order.payment_status)} */}
            </span>
          </Text>
        </div>
      )}
    </div>
  )
}

export default OrderDetails
