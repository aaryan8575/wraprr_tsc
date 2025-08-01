import React from "react"
import TopHeader from "./TopHeader"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "src/components/ui/hover-card"
import { CMSLink } from "src/components/Link"
import { HttpTypes, StoreProductCategory } from "@medusajs/types"
import Link from "next/link"
import { ImageMedia } from "src/components/Media/ImageMedia"

const DesktopNav = ({
  headerData,
  customer,
}: // categories,
{
  headerData: any
  customer: HttpTypes.StoreCustomer
  // categories: StoreProductCategory[]
}) => {
  return (
    <nav className="w-full border-b bg-white">
      {/* Top Bar */}
      <TopHeader
        logo={headerData.logo}
        headerData={headerData}
        customer={customer}
      />
      {/* Main Navigation: Categories */}
      <div className="w-full bg-white max-md:hidden">
        <div className="px-container">
          <nav className="flex items-center justify-start gap-4 lg:gap-8 py-2">
            {headerData &&
              headerData?.navlinks?.length > 0 &&
              headerData.navlinks.map((item) => {
                if (item.otherLinks.links.length || item.cards.length) {
                  return (
                    <HoverCard key={item.id} openDelay={100} closeDelay={300}>
                      <HoverCardTrigger
                        asChild
                        className="flex items-center gap-1 text-base font-normal hover:text-secondary data-[state=open]:text-secondary transition-colors group"
                      >
                        <span>{item.linkTitle}</span>
                      </HoverCardTrigger>
                      <HoverCardContent className="w-dvw border-none p-0 py-8">
                        <div className="bg-white px-container">
                          <div className="grid grid-cols-4 gap-4">
                            <div className="col-span-3 grid grid-cols-3 border border-black divide-x divide-black">
                              {item.cards &&
                                item.cards.length &&
                                item.cards.slice(0, 3).map((card) => (
                                  <div key={card.id} className="flex flex-col">
                                    <Link
                                      href={card.cardUrl ?? "#"}
                                      className="relative aspect-square w-full"
                                    >
                                      <ImageMedia
                                        resource={card.image}
                                        fill
                                        imgClassName="object-cover"
                                      />
                                    </Link>
                                    {card?.cardLabel && (
                                      <h3 className="border border-t-black text-heading4 font-normal font-caslon text-center py-2">
                                        {card?.cardLabel}
                                      </h3>
                                    )}
                                  </div>
                                ))}
                            </div>
                            {item.otherLinks && (
                              <div className="col-span-1 pl-6">
                                {item.otherLinks.links &&
                                  item.otherLinks.links.length > 0 && (
                                    <div className="flex flex-col gap-4">
                                      <p>Others</p>
                                      <div className="flex flex-col gap-2">
                                        {item.otherLinks.links.map(
                                          (otherlink) => (
                                            <CMSLink
                                              key={otherlink.id}
                                              {...otherlink.link}
                                            />
                                          )
                                        )}
                                      </div>
                                    </div>
                                  )}
                              </div>
                            )}
                          </div>
                        </div>
                      </HoverCardContent>
                    </HoverCard>
                  )
                } else {
                  return (
                    <Link
                      href={item.linkUrl}
                      className="flex items-center gap-1 text-base font-normal hover:text-secondary data-[state=open]:text-secondary transition-colors group"
                      key={item.id}
                    >
                      {item.linkTitle}
                    </Link>
                  )
                }
              })}
          </nav>
        </div>

        {/* Product showcase section */}
      </div>
    </nav>
  )
}

export default DesktopNav
