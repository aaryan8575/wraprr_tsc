"use server"

import configPromise from "@payload-config"
import { getPayload } from "payload"

const getSignUpInfo = async () => {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: "signUpInfo",
    limit: 1000,
    pagination: false,
  })

  return result.docs?.[result?.totalDocs - 1] || null
}
export default getSignUpInfo
