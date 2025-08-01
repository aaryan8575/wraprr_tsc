"use server"

import { sdk } from "@lib/config"
import medusaError from "@lib/util/medusa-error"
import { cache } from "react"
import { getAuthHeaders } from "./cookies"
import { HttpTypes } from "@medusajs/types"

export const retrieveOrder = cache(async function (id: string) {
  return sdk.store.order
    .retrieve(
      id,
      { fields: "*payment_collections.payments" },
      { next: { tags: ["order"] }, ...getAuthHeaders() }
    )
    .then(({ order }) => order)
    .catch((err) => medusaError(err))
})

export const listOrders = async (
  limit: number = 10,
  offset: number = 0,
  filters?: Record<string, any>
) => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.client
    .fetch<HttpTypes.StoreOrderListResponse>(`/store/orders`, {
      method: "GET",
      query: {
        offset,
        order: "-created_at",
        fields:
          "*items,+items.metadata,*items.variant,*items.product,*customer,+shipping_address.address_1,+shipping_address.address_2,+shipping_address.city,+shipping_address.country,*items.variant.options,*items.variant.options.option",
        ...filters,
      },
      headers,

      cache: "no-store",
    })
    .then(({ orders }) => orders)
    .catch((err) => medusaError(err))
}

export async function generateInvoice(orderId: string) {
  return await sdk.client
    .fetch<HttpTypes.StoreOrderListResponse>(
      `/store/generate-invoice?orderId=${orderId}&includeBuffer=true`,
      {
        method: "GET",
        headers: {
          "x-publishable-api-key":
            process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "pk_test",
          "Content-Type": "application/json",
        },
      }
    )
    .then((res) => {
      return res
    })
    .catch((err) => {})
}

export const createTransferRequest = async (
  state: {
    success: boolean
    error: string | null
    order: HttpTypes.StoreOrder | null
  },
  formData: FormData
): Promise<{
  success: boolean
  error: string | null
  order: HttpTypes.StoreOrder | null
}> => {
  const id = formData.get("order_id") as string

  if (!id) {
    return { success: false, error: "Order ID is required", order: null }
  }

  const headers = await getAuthHeaders()

  return await sdk.client
    .fetch<HttpTypes.StoreOrder>(`/store/orders/${id}/transfer/request`, {
      method: "POST",
      headers,
    })
    .then((res) => {
      console.log("res", res)
      return { success: true, error: null, order: res }
    })
    .catch((err) => {
      console.log("err", err)
      return { success: false, error: err.message, order: null }
    })

  // return await sdk.store.order
  //   .requestTransfer(
  //     id,
  //     {},
  //     {
  //       fields: "id, email",
  //     },
  //     headers
  //   )
  //   .then(({ order }) => {
  //     console.log("order", order)
  //     return { success: true, error: null, order }
  //   })
  //   .catch((err) => ({ success: false, error: err.message, order: null }))
}

export const acceptTransferRequest = async (id: string, token: string) => {
  const headers = await getAuthHeaders()

  return await sdk.store.order
    .acceptTransfer(id, { token }, {}, headers)
    .then(({ order }) => ({ success: true, error: null, order }))
    .catch((err) => ({ success: false, error: err.message, order: null }))
}

export const declineTransferRequest = async (id: string, token: string) => {
  const headers = await getAuthHeaders()

  return await sdk.store.order
    .declineTransfer(id, { token }, {}, headers)
    .then(({ order }) => ({ success: true, error: null, order }))
    .catch((err) => ({ success: false, error: err.message, order: null }))
}
