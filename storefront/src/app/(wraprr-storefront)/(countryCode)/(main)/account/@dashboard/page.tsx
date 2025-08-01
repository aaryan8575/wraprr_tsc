import { Metadata } from "next"

import { notFound } from "next/navigation"
import { getCustomer } from "@lib/data/customer"

import { listOrders } from "@lib/data/orders"
import ClientRedirect from "@modules/account/components/client-redirect"

export const metadata: Metadata = {
  title: "Account",
  description: "Overview of your account activity.",
}

export default async function OverviewTemplate() {
  const customer = await getCustomer().catch(() => null)
  const orders = (await listOrders().catch(() => null)) || null

  if (!customer) {
    notFound()
  }

  return (
    <>
      <ClientRedirect />
      {/* <Overview customer={customer} orders={orders} /> */}
    </>
  )
}
