import React, { Suspense } from "react"
import WraprrLogo from "../../../../public/icons/WraprrLogo.svg"
import { Search, ShoppingBag, Menu } from "lucide-react"
import MSideMenu from "src/components/MSideMenu"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import { CMSLink } from "src/components/Link"
import { StoreProductCategory } from "@medusajs/types"
import { ImageMedia } from "src/components/Media/ImageMedia"

type Props = {
  headerData: any
  categories: StoreProductCategory[]
}

const MobileNav = ({ headerData, categories }: Props) => {
  return (
    <header className="flex justify-between items-center py-2">
      <div className="flex gap-2 items-center">
        <MSideMenu headerData={headerData} />
        <LocalizedClientLink href="/">
          <ImageMedia resource={headerData.logo} />
        </LocalizedClientLink>
      </div>
      <div className="flex gap-2 items-center">
        <CMSLink url={"/search"} aria-label="Search" className="border p-1">
          <Search className="w-4 h-4" />
        </CMSLink>
        <Suspense
          fallback={
            <LocalizedClientLink
              className="hover:text-ui-fg-base flex gap-2"
              href="/cart"
              data-testid="nav-cart-link"
            >
              Cart (0)
            </LocalizedClientLink>
          }
        >
          <CartButton />
        </Suspense>
      </div>
    </header>
  )
}

export default MobileNav
