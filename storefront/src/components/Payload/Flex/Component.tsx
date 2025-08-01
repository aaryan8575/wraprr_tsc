import { Page } from "src/payload-types"
import { HttpTypes } from "@medusajs/types"
import React from "react"
import { FlexWrapper } from "./FlexWrapper"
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
  flexWrap?: boolean
}

export const Flex: React.FC<Props> = ({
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
  flexWrap,
}) => {
  const hasChildren = children && Array.isArray(children) && children.length > 0

  if (hasChildren) {
    return (
      <FlexWrapper
        desktopPosition={desktopPosition || ""}
        desktopVisibility={desktopVisibility || ""}
        tabletPosition={tabletPosition || ""}
        tabletVisibility={tabletVisibility || ""}
        mobilePosition={mobilePosition || ""}
        mobileVisibility={mobileVisibility || ""}
        divide={divide}
        gap={gap}
        flexWrap={flexWrap}
      >
        <RenderBlocks blocks={children} />
      </FlexWrapper>
    )
  }
  return null
}
