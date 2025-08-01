import { HttpTypes } from "@medusajs/types"
import { Footer } from "src/payload-types"
import FooterLayout1 from "./FooterLayout1/Component"

const blockComponents = {
  "footer-layout-1": FooterLayout1,
}

export const PayLoadFooter: React.FC<{
  blocks: Footer["layout"][0][]
  region: HttpTypes.StoreRegion
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0
  if (hasBlocks) {
    return (
      <>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <Block
                  key={index}
                  {...block}
                  disableInnerContainer
                  region={props.region}
                />
              )
            }
          }
          return null
        })}
      </>
    )
  }
}
