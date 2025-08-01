"use client"

import { usePathname } from "next/navigation"
import { Fragment, useEffect, useRef, useState } from "react"

import { convertToLocale } from "@lib/util/money"
import { HttpTypes, StoreProduct } from "@medusajs/types"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { CreditCard, ShoppingBag, ShoppingCart, X } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
  SheetTrigger,
  SheetFooter,
} from "src/components/ui/sheet"
import { CMSLink } from "src/components/Link"
import { Button } from "@medusajs/ui"
import { Button as CustomButton } from "src/components/ui/button"
import Clip from "../../../../../public/icons/clip.svg"
import MasterCard from "../../../../../public/icons/masterCard.svg"
import BankTransferCard from "../../../../../public/icons/banktransferCard.svg"
import AmexCard from "../../../../../public/icons/amexCard.svg"
import VisaCard from "../../../../../public/icons/visaCard.svg"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "src/components/ui/carousel"
import ProductCard from "src/components/ProductCard"
import CartSliderItem from "../CartSlliderItem"
import SliderRelatedProducts from "../SliderRelatedProducts"

const CartDropdown = ({
  cart: cartState,
  pricedProducts,
  children,
}: {
  cart?: HttpTypes.StoreCart | null
  pricedProducts?: StoreProduct[]
  children?: React.ReactNode
}) => {
  const [activeTimer, setActiveTimer] = useState<
    ReturnType<typeof setTimeout> | undefined
  >(undefined)
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false)

  const open = () => setCartDropdownOpen(true)
  const close = () => setCartDropdownOpen(false)

  const totalItems =
    cartState?.items?.reduce((acc, item) => {
      return acc + item.quantity
    }, 0) || 0

  const subtotal = cartState?.subtotal ?? 0
  const itemRef = useRef<number>(totalItems || 0)

  const timedOpen = () => {
    open()

    const timer = setTimeout(close, 5000)

    setActiveTimer(timer)
  }

  const openAndCancel = () => {
    if (activeTimer) {
      clearTimeout(activeTimer)
    }

    open()
  }

  // Clean up the timer when the component unmounts
  useEffect(() => {
    return () => {
      if (activeTimer) {
        clearTimeout(activeTimer)
      }
    }
  }, [activeTimer])

  const pathname = usePathname()

  // open cart dropdown when modifying the cart items, but only if we're not on the cart page
  useEffect(() => {
    if (itemRef.current !== totalItems && !pathname.includes("/cart")) {
      timedOpen()
    }
    itemRef.current = totalItems
  }, [totalItems, pathname])

  return (
    <div className="h-full z-50">
      <Sheet open={cartDropdownOpen} onOpenChange={setCartDropdownOpen}>
        <SheetTrigger asChild>
          <button
            className="flex bg-apple gap-1 items-center p-1  px-2"
            onClick={() => setCartDropdownOpen(true)}
            data-testid="nav-cart-link"
          >
            <ShoppingBag className="w-4 h-4 text-white" />
            <span className="bg-primary text-white text-xs px-1.5 py-[2px]">
              {totalItems}
            </span>
          </button>
        </SheetTrigger>

        <SheetContent
          side="right"
          className="p-0 flex flex-col max-w-full"
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <SheetHeader className="border-b border-black">
            <div className="flex justify-between items-center">
              <SheetTitle className="flex gap-2 items-center">
                {/* <span className="text-heading3 font-caslon">Cart</span> */}
                <div className="flex bg-apple gap-1 items-center p-1 px-4">
                  <ShoppingBag className="w-4 h-4 text-white" />
                  <span className="bg-primary text-white text-xs px-1.5 py-[2px]">
                    {totalItems}
                  </span>
                </div>
                <p className="font-caslon text-body">Shopping Cart</p>
              </SheetTitle>
              <SheetClose className="">
                <X />
              </SheetClose>
            </div>
          </SheetHeader>
          {cartState && cartState.items?.length ? (
            <div className="flex flex-col gap-4 overflow-y-scroll px-4 no-scrollbar">
              {cartState &&
                cartState?.items &&
                cartState?.items.length > 0 &&
                cartState.items
                  .sort((a, b) => {
                    return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                  })
                  .map((item) => (
                    <Fragment key={item.id}>
                      <CartSliderItem item={item} />
                    </Fragment>
                  ))}
              {/* {pricedProducts && pricedProducts.length > 0 && (
                <SliderRelatedProducts pricedProducts={pricedProducts} />
              )} */}
              {children}
            </div>
          ) : (
            <div className="p-4 flex flex-col gap-4">
              <ShoppingCart
                className="aspect-square stroke-secondary"
                height={80}
                width={80}
              />
              <span>Your shopping bag is empty.</span>
              <div>
                <LocalizedClientLink href="/store">
                  <>
                    <span className="sr-only">Go to all products page</span>
                    <Button
                      onClick={() => setCartDropdownOpen(false)}
                      className="rounded-none"
                    >
                      Explore products
                    </Button>
                  </>
                </LocalizedClientLink>
              </div>
            </div>
          )}
          {cartState && cartState.items?.length ? (
            <SheetFooter className="px-0 pt-0">
              <div className="flex flex-col gap-y-4 px-4">
                <div className="flex items-center justify-between">
                  <span className="text-ui-fg-base font-semibold">
                    Total <span className="font-normal">(excl. taxes)</span>
                  </span>
                  <span
                    className="text-large-semi"
                    data-testid="cart-subtotal"
                    data-value={cartState?.item_subtotal}
                  >
                    {convertToLocale({
                      amount: cartState?.item_subtotal ?? 0,
                      currency_code: cartState.currency_code,
                    })}
                  </span>
                </div>
                <div className="flex">
                  <CustomButton
                    variant={"outline"}
                    className="flex flex-1 gap-2 rounded-none"
                  >
                    <Clip /> <span> SHARE CART</span>
                  </CustomButton>
                  <CMSLink
                    appearance={"default"}
                    url={"/checkout?step=address"}
                    label={"Go to checkout"}
                    className="w-full flex-1 rounded-none"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1 justify-center items-center border-t pt-2 border-black px-4">
                <p className="text-center text-caption font-dm">
                  Prices and delivery options are not guaranteed until you’ve
                  reached checkout. We accept
                </p>
                <div className="flex gap-2">
                  <VisaCard /> <MasterCard /> <AmexCard /> <BankTransferCard />
                </div>
              </div>
            </SheetFooter>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default CartDropdown
