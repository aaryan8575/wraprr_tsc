"use server"

import configPromise from "@payload-config"
import { getPayload } from "payload"

const productByHandle = async ({
  product_handle,
}: {
  product_handle: string
}) => {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: "products",
    limit: 1000,
    pagination: false,
    where: {
      product_handle: {
        equals: product_handle,
      },
    },
  })

  return result.docs?.[0] || null
}
export default productByHandle
