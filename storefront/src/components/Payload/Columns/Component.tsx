import { Page } from "src/payload-types"
import { HttpTypes } from "@medusajs/types"
import React from "react"
import { ColumnsWrapper } from "./ColumnsWrapper"
import { RenderBlocks } from "src/blocks/RenderBlocks"

type Props = {
  children: Page["layout"][0][]
  region: HttpTypes.StoreRegion
  gap: number
  desktopPosition?: string
  desktopVisibility?: string
  tabletPosition?: string
  tabletVisibility?: string
  mobilePosition?: string
  mobileVisibility?: string
  divide?: "true" | "false"
  borderColor?: string | null
  backgroundColor?: string | null
  borderWidth?: number | null
  borderRadius?: number | null
}

export const Columns: React.FC<Props> = ({
  borderColor,
  backgroundColor,
  borderWidth,
  borderRadius,
  children,
  region,
  gap,
  desktopPosition,
  desktopVisibility,
  tabletPosition,
  tabletVisibility,
  mobilePosition,
  mobileVisibility,
  divide = "false",
}) => {
  const hasChildren = children && Array.isArray(children) && children.length > 0

  if (hasChildren) {
    return (
      <ColumnsWrapper
        desktopPosition={desktopPosition || ""}
        desktopVisibility={desktopVisibility || ""}
        tabletPosition={tabletPosition || ""}
        tabletVisibility={tabletVisibility || ""}
        mobilePosition={mobilePosition || ""}
        mobileVisibility={mobileVisibility || ""}
        gap={gap}
        divide={divide}
        backgroundColor={backgroundColor as string | undefined}
        borderColor={borderColor as string | undefined}
        borderRadius={borderRadius}
        borderWidth={borderWidth}
      >
        <RenderBlocks blocks={children} />
      </ColumnsWrapper>
    )
  }
  return null
}
