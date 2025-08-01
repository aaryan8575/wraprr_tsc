import { Metadata } from "next"

import OrderOverview from "@modules/account/components/order-overview"
import { notFound } from "next/navigation"
import { listOrders } from "@lib/data/orders"
import TransferRequestForm from "@modules/account/components/transfer-request-form"

export const metadata: Metadata = {
  title: "Orders",
  description: "Overview of your previous orders.",
}

export default async function Orders() {
  const orders = await listOrders()

  if (!orders) {
    notFound()
  }

  return (
    <div
      className="w-full lg:px-4 flex flex-1 flex-col justify-between h-full"
      data-testid="orders-page-wrapper"
    >
      <OrderOverview orders={orders} />
      {/* <TransferRequestForm /> */}
    </div>
  )
}
