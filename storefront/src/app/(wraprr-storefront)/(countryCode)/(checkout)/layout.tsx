import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ChevronDown } from "lucide-react"
import Image from "next/image"
import { FinalPayLoadFooter } from "src/blocks/Footer/Component"
import Header from "src/blocks/Header/Component"
import OfferSection from "src/blocks/OfferSection/Component"
import { ImageMedia } from "src/components/Media/ImageMedia"
import { getCachedGlobal } from "src/utilities/getGlobals"

export default async function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const headerData = await getCachedGlobal("header", 1)()
  return (
    <div className="w-full bg-white relative small:min-h-screen">
      {/* <Header /> */}
      <div className="h-16 bg-white border-b ">
        <nav className="flex h-full items-center px-container justify-between">
          <LocalizedClientLink
            href="/cart"
            className="text-small-semi text-ui-fg-base flex items-center gap-x-2 uppercase flex-1 basis-0"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="mt-px md:hidden txt-compact-plus text-ui-fg-subtle hover:text-ui-fg-base ">
              Cart
            </span>
            <span className="mt-px hidden md:block txt-compact-plus text-ui-fg-subtle hover:text-ui-fg-base">
              Back to shopping cart
            </span>
          </LocalizedClientLink>
          <LocalizedClientLink href="/">
            {headerData && headerData?.logo ? (
              <ImageMedia resource={headerData?.logo} />
            ) : (
              <Image
                alt="headerlogo"
                width={100}
                height={100}
                src={"/images/Wraprr_Logo.png"}
              />
            )}
          </LocalizedClientLink>
          <div className="flex-1 basis-0" />
        </nav>
      </div>
      <div className="relative" data-testid="px-container">
        {children}
      </div>
      <OfferSection />
      <FinalPayLoadFooter region={{} as HttpTypes.StoreRegion} />
    </div>
  )
}
