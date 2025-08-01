import React from "react"

import type { Page } from "src/payload-types"

import GeneralLayout1 from "./GeneralLayout1"
import GeneralLayout2 from "./GeneralLayout2"

const generalLayouts = {
  generallayout1: GeneralLayout1,
  generallayout2: GeneralLayout2,
}

export const RenderGeneralLayout: React.FC<Page["generalLayouts"]> = (
  props
) => {
  const { General } = props || {}

  if (!General || General.length === 0) return null

  const LayoutToRender = generalLayouts[General[0].blockType]

  if (!LayoutToRender) return null

  return <LayoutToRender {...props} />
}
