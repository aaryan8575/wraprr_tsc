import Link from "next/link"
import React, { Suspense } from "react"
import { Search, ShoppingBag, User, UserCheck } from "lucide-react"
import { CMSLink } from "src/components/Link"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import { ImageMedia } from "src/components/Media/ImageMedia"
import MSideMenu from "src/components/MSideMenu"
import Image from "next/image"
import { HttpTypes } from "@medusajs/types"
import SelectButton from "./SelectButton"

type Props = {
  logo: any
  headerData: any
  customer: HttpTypes.StoreCustomer
}

const TopHeader = ({ logo, headerData, customer }: Props) => {
  return (
    <div className="px-container flex justify-between items-center py-3 border border-b">
      {/* Left: Products Dropdown & Explore */}
      <SelectButton headerData={headerData} variant="desktop" />
      <div className="md:hidden">
        <MSideMenu headerData={headerData} customer={customer} />
      </div>
      {/* Center: Logo */}
      <LocalizedClientLink href="/">
        {logo ? (
          <ImageMedia resource={logo} />
        ) : (
          <Image
            alt="headerlogo"
            width={100}
            height={100}
            src={"/images/Wraprr_Logo.png"}
          />
        )}
      </LocalizedClientLink>
      {/* Right: Search, Login/Signup, Cart */}
      <div className="flex gap-2 md:gap-4 items-center">
        <CMSLink
          url={"/search"}
          aria-label="Search"
          className="border p-1 py-[2px]"
        >
          <Search className="w-4 md:w-5 aspect-square" />
        </CMSLink>
        <CMSLink
          url="/account"
          className="max-md:hidden px-3 py-1 border text-caption"
        >
          {customer ? (
            <UserCheck className="w-5 aspect-square" />
          ) : (
            "Login / Signup"
          )}
        </CMSLink>
        <Suspense
          fallback={
            <LocalizedClientLink
              className="flex bg-apple gap-1 items-center p-1 px-2"
              href="/cart"
              data-testid="nav-cart-link"
            >
              <ShoppingBag className="w-4 h-4 text-white" />
              <span className="bg-primary text-white text-xs px-1.5 py-[2px]">
                0
              </span>
            </LocalizedClientLink>
          }
        >
          <CartButton />
        </Suspense>
      </div>
    </div>
  )
}

export default TopHeader
