import React from "react"
import Link from "next/link"
import { listCategories } from "@lib/data/categories"
import Image from "next/image"
import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"
import RichText from "src/components/RichText"
import { CMSLink } from "src/components/Link"

type Props = {
  collectionIds: string[]
  populateBy?: "collection" | "selection" | null | undefined
  limit?: number | null | undefined
  discountBox?: any
  links?: any
}

const FeaturedCategories = async ({
  collectionIds,
  populateBy,
  limit,
  discountBox,
  links,
}: Props) => {
  let pricedProducts: any[] = []

  if (populateBy === "collection") {
    const products = await listCategories({
      id: collectionIds?.map((item: any) => item.category_id),
      limit,
    })
    pricedProducts = products
  } else if (populateBy === "selection") {
    const products = await listCategories({
      id: collectionIds?.map((item: any) => item),
    })
    pricedProducts = products
  } else {
    console.log("fatch to fail")
  }

  const mobileCols = 2
  const desktopCols = 3

  const mobileRemainder = pricedProducts.length % mobileCols
  const desktopRemainder = pricedProducts.length % desktopCols

  let colSpanClass = "col-span-2 lg:col-span-3"

  if (mobileRemainder === 1 && desktopRemainder === 1) {
    colSpanClass = "col-span-1 lg:col-span-2"
  } else if (mobileRemainder === 1 && desktopRemainder === 2) {
    colSpanClass = "col-span-1 lg:col-span-1"
  } else if (mobileRemainder === 0 && desktopRemainder === 1) {
    colSpanClass = "col-span-2 lg:col-span-2"
  } else if (mobileRemainder === 0 && desktopRemainder === 2) {
    colSpanClass = "col-span-2 lg:col-span-1"
  } else if (mobileRemainder === 1 && desktopRemainder === 0) {
    colSpanClass = "col-span-1 lg:col-span-3"
  }

  return (
    <div className="">
      {pricedProducts && pricedProducts.length && (
        <div className="grid grid-cols-2 lg:grid-cols-3 bg-black gap-[1px] p-[1px]">
          {pricedProducts &&
            pricedProducts.map((category) => {
              return (
                <Link
                  key={category.id}
                  href={`/categories/${category?.handle}`}
                  className="flex flex-col divide-y divide-black bg-white"
                >
                  <h3 className="text-heading3 font-normal font-caslon text-center py-2 flex-1">
                    {category.name}
                  </h3>
                  <div className="relative aspect-square w-full">
                    {category?.category_details?.thumbnail && (
                      <Image
                        src={category?.category_details?.thumbnail}
                        fill
                        className="object-cover"
                        alt={category.name}
                      />
                    )}
                  </div>
                </Link>
              )
            })}

          {/* Static orange promotional box */}
          <div
            className={`flex flex-col gap-4 items-center justify-center bg-secondary p-4 md:p-8
            ${colSpanClass}`}
          >
            <RichText data={discountBox as DefaultTypedEditorState} />
            {links &&
              links.map((link: any) => (
                <CMSLink
                  key={link.id}
                  {...link.link}
                  className="text-white self-start underline underline-offset-8"
                />
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default FeaturedCategories
