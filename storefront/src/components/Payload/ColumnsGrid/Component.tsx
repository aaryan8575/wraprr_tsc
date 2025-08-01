import { Page } from "src/payload-types"
import { HttpTypes } from "@medusajs/types"
import React from "react"

import { RenderBlocks } from "src/blocks/RenderBlocks"
import { ColumnsGridWrapper } from "./ColumnsGridWrapper"

type Props = {
  children: Page["layout"][0][]
  gap: number
  noOfColumns: number
  isBorder?: boolean
}

export const ColumnsGrid: React.FC<Props> = ({
  children,
  gap,
  noOfColumns,
  isBorder,
}) => {
  const hasChildren = children && Array.isArray(children) && children.length > 0

  if (hasChildren) {
    return (
      <ColumnsGridWrapper
        gap={gap}
        noOfColumns={noOfColumns}
        isBorder={isBorder}
      >
        <RenderBlocks blocks={children} gap={gap} isBorder={isBorder} />
      </ColumnsGridWrapper>
    )
  }
  return null
}
