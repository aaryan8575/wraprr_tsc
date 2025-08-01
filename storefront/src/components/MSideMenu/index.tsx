import React from "react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet"
import { Button } from "../ui/button"
import { ChevronLeft, ChevronRight, Menu, UserCheck, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { CMSLink } from "../Link"
import { ImageMedia } from "../Media/ImageMedia"
import { HttpTypes } from "@medusajs/types"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import SelectButton from "src/blocks/Header/DesktopNav/SelectButton"

type Props = {
  headerData: any
  customer: HttpTypes.StoreCustomer
}

const MSideMenu = ({ headerData, customer }: Props) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="p-0">
          <Menu className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" asChild className="gap-0">
        <div className="flex flex-col h-full">
          {/* Header with tabs */}
          <SheetHeader className="p-4 border border-b">
            <SheetTitle className="sr-only">
              <span>mobile sheet header</span>
            </SheetTitle>
            <div className="flex items-center justify-between">
              <SelectButton headerData={headerData} />
              <SheetClose>
                <X className="w-5 h-5" />
              </SheetClose>
            </div>
          </SheetHeader>

          {/* Navigation Content */}
          <div className="flex-1 p-4 overflow-y-auto border border-b flex flex-col gap-4">
            {headerData &&
              headerData?.navlinks?.length > 0 &&
              headerData.navlinks.map((item) => {
                // const entry = data as any
                if (item.otherLinks.links.length || item.cards.length) {
                  return (
                    <Sheet key={item.id}>
                      <SheetTrigger
                        asChild
                        className="flex justify-between items-center"
                      >
                        <p className="text-base font-normal hover:text-secondary">
                          {item.linkTitle}
                          <ChevronRight className="w-4 h-4" />
                        </p>
                      </SheetTrigger>
                      <SheetContent side="left" className="gap-0">
                        <SheetTitle className="sr-only">
                          <span>mobile sheet header</span>
                        </SheetTitle>
                        <SheetHeader className="p-4 border border-b">
                          <SheetClose className="flex items-center gap-1">
                            <ChevronLeft />
                            <span>{item.linkTitle}</span>
                          </SheetClose>
                        </SheetHeader>
                        <div className="p-4 flex flex-col gap-4 overflow-y-auto">
                          <div className="border border-black">
                            {item.cards &&
                              item.cards.length &&
                              item.cards.slice(0, 3).map((card) => (
                                <div key={card.id} className="flex flex-col">
                                  <Link
                                    href={card.cardUrl ?? "#"}
                                    className="relative aspect-[4/3] w-full"
                                  >
                                    <SheetClose>
                                      <ImageMedia
                                        resource={card.image}
                                        fill
                                        imgClassName="object-cover"
                                      />
                                    </SheetClose>
                                  </Link>
                                  {card?.cardLabel && (
                                    <h3 className="border border-y-black text-heading3 font-normal font-caslon text-center">
                                      {card?.cardLabel}
                                    </h3>
                                  )}
                                </div>
                              ))}
                          </div>
                          {item.otherLinks && (
                            <div>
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
                      </SheetContent>
                    </Sheet>
                  )
                } else {
                  return (
                    <Link
                      href={item.linkUrl}
                      className="text-base font-normal hover:text-secondary transition-colors"
                      key={item.id}
                    >
                      <SheetClose className="text-start">
                        {item.linkTitle}
                      </SheetClose>
                    </Link>
                  )
                }
              })}
          </div>

          {/* Bottom Section */}
          <div className="border-t p-4 flex-1 flex flex-col justify-between">
            <SheetClose asChild>
              <CMSLink
                url={"/account"}
                className="w-full"
                appearance={"outline"}
              >
                {customer ? (
                  <UserCheck className="w-5 aspect-square" />
                ) : (
                  " Login / Signup"
                )}
              </CMSLink>
            </SheetClose>

            <div className="space-y-2 text-subtitle text-gray-600">
              <SheetClose asChild>
                <Link href="/contact" className="block hover:text-primary">
                  Contact Us
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/help" className="block hover:text-primary">
                  Help Center
                </Link>
              </SheetClose>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MSideMenu
