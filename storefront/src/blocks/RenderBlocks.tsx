import React, { Fragment } from "react"

import type { Page } from "src/payload-types"
import { ArchiveBlock } from "./ArchiveBlock/Component"
import { ContentBlock } from "./Content/Component"
import { CallToActionBlock } from "./CallToAction/Component"
import { FormBlock } from "./Form/Component"
import { MediaBlock } from "./MediaBlock/Component"

import { FeaturedCategoriesSection } from "./FeaturedCategoriesSection/Component"
import FeaturedProductsSection from "./FeaturedProductsSection/Component"
import { Grid } from "src/components/Grid/Component"
import ProductFeatureHighlights from "./ProductFeatureHighlights/Component"
import { Flex } from "src/components/Payload/Flex/Component"
import { RichTextBlock } from "src/components/Payload/RichTextBlock/Component"
import { Columns } from "src/components/Payload/Columns/Component"
import { ContactBlock } from "./ContactBlock/Component"
import { DEFAULT_REGION } from "@lib/util/constant"
import TabBlock from "./TabBlock/Component"
import { ColumnsGrid } from "src/components/Payload/ColumnsGrid/Component"
import { AboutUsBlock } from "src/components/Payload/AboutUsBlock/Component"

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  featuredProducts: FeaturedProductsSection,
  featuredCategories: FeaturedCategoriesSection,
  grid: Grid,
  flex: Flex,
  columns: Columns,
  richTextBlock: RichTextBlock,
  productHighlights: ProductFeatureHighlights,
  contactBlock: ContactBlock,
  tabBlock: TabBlock,
  columnsGrid: ColumnsGrid,
  aboutUsBlock: AboutUsBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page["layout"][0][]
  slug?: string
  gap?: number
  isBorder?: boolean
}> = (props) => {
  const { blocks, slug, gap = 0, isBorder = false } = props

  const countryCode = DEFAULT_REGION

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block =
              blockComponents[blockType as keyof typeof blockComponents]

            if (Block) {
              return (
                <div
                  key={index}
                  style={{
                    height: "100%",
                    marginBottom: `${gap}px`,
                    borderWidth: isBorder ? "1px" : "0px",
                    borderColor: isBorder ? "#000" : undefined,
                  }}
                >
                  <Block
                    {...block}
                    // @ts-expect-error there may be some mismatch between the expected types here
                    countryCode={countryCode}
                    // @ts-expect-error there may be some mismatch between the expected types here
                    slug={slug}
                    // @ts-expect-error there may be some mismatch between the expected types here
                    disableInnerContainer
                  />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
