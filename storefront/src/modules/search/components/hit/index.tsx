import { Container, Text } from "@medusajs/ui"

import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import Image from "next/image"

export type ProductHit = {
  id: string
  title: string
  handle: string
  description: string | null
  thumbnail: string | null
  variants: HttpTypes.StoreProductVariant[]
  collection_handle: string | null
  collection_id: string | null
}

type HitProps = {
  hit: ProductHit
}

const Hit = ({ hit }: HitProps) => {
  const isDefaultImage = !hit?.thumbnail
  return (
    <LocalizedClientLink
      href={`/shop/${hit.handle}`}
      data-testid="search-result"
    >
      <div key={hit.id} className="flex flex-col h-full bg-white">
        <div className="relative aspect-square w-full flex items-center justify-center">
          {isDefaultImage ? (
            <Image
              src="/images/default_image.png"
              alt="image"
              title="product model image"
              width={200}
              height={200}
              className="object-contain"
              style={{ maxWidth: 80, maxHeight: 80 }}
            />
          ) : (
            <Image
              src={hit?.thumbnail || ""}
              alt="image"
              title="product model image"
              fill
              className="object-cover"
            />
          )}
        </div>
        <p className="text-heading5 bg-white font-caslon py-1 flex flex-1 justify-center px-2 border-t border-black">
          {hit?.title}
        </p>
      </div>
    </LocalizedClientLink>
  )
}

export default Hit

// <LocalizedClientLink
//   href={`/products/${hit.handle}`}
//   data-testid="search-result"
// >
//   <Container
//     key={hit.id}
//     className="flex sm:flex-col gap-2 w-full p-4 shadow-elevation-card-rest hover:shadow-elevation-card-hover items-center sm:justify-center"
//   >
//     <Thumbnail
//       thumbnail={hit.thumbnail}
//       size="square"
//       className="group h-12 w-12 sm:h-full sm:w-full"
//     />
//     <div className="flex flex-col justify-between group">
//       <div className="flex flex-col">
//         <Text
//           className="text-ui-fg-subtle"
//           data-testid="search-result-title"
//         >
//           {hit.title}
//         </Text>
//       </div>
//     </div>
//   </Container>
// </LocalizedClientLink>
