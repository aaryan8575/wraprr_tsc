import { HttpTypes } from "@medusajs/types"
import { GridWrapper } from "./GridWrapper"
import { Page } from "src/payload-types"
import { RenderBlocks } from "src/blocks/RenderBlocks"

type Props = {
  children: Page["layout"][0][]
  gridSection: "false" | "true"
  mobileGrid: string
  desktopGrid: string
  tabletGrid: string
  mobilePosition: string
  tabletPosition: string
  desktopPosition: string
  desktopLegibility: string
  tabletLegibility: string
  mobileLegibility: string
  position: "start" | "center" | "end" | "justify"
  gap: string
  maxWidth?: number
  region: HttpTypes.StoreRegion
  isBorder?: boolean
}

export const Grid = ({
  children,
  gridSection = "false",
  mobileGrid,
  desktopGrid,
  tabletGrid,
  mobilePosition,
  tabletPosition,
  desktopPosition,
  desktopLegibility,
  tabletLegibility,
  mobileLegibility,
  gap,
  region,
  maxWidth,
  isBorder,
}: Props) => {
  const hasChildren = children && Array.isArray(children) && children.length > 0

  if (hasChildren) {
    return (
      <GridWrapper
        gridSection={gridSection}
        mobileGrid={mobileGrid}
        desktopGrid={desktopGrid}
        tabletGrid={tabletGrid}
        gap={gap}
        maxWidth={maxWidth}
        region={region}
        mobilePosition={mobilePosition}
        tabletPosition={tabletPosition}
        desktopPosition={desktopPosition}
        desktopLegibility={desktopLegibility}
        tabletLegibility={tabletLegibility}
        mobileLegibility={mobileLegibility}
        isBorder={isBorder}
      >
        <RenderBlocks blocks={children} />
      </GridWrapper>
    )
  }
  return null
}
