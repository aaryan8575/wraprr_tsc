import React from "react"
import { HttpTypes } from "@medusajs/types"
import { getCachedGlobal } from "src/utilities/getGlobals"
import { PayLoadFooter } from "./PayLoadFooter"
import { Footer } from "src/payload-types"

type Props = {
  region: HttpTypes.StoreRegion
}

export const FinalPayLoadFooter: React.FC<Props> = async ({ region }) => {
  const footerData = (await getCachedGlobal("footer", 1)()) as Footer

  const hasChildren =
    footerData.layout &&
    Array.isArray(footerData.layout) &&
    footerData.layout.length > 0

  if (hasChildren) {
    return <PayLoadFooter blocks={footerData.layout} region={region} />
  }
  return null
}
