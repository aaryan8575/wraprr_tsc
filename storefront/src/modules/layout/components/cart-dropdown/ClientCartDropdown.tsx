"use client"

import CartDropdown from "./index"
import { ReactNode } from "react"
import { HttpTypes, StoreProduct } from "@medusajs/types"

interface CartClientWrapperProps {
  cart?: HttpTypes.StoreCart | null
  pricedProducts?: StoreProduct[]
  children?: ReactNode
}

const CartClientWrapper = ({
  cart,
  pricedProducts,
  children,
}: CartClientWrapperProps) => {
  // Pass children as a prop to CartDropdown
  return (
    <CartDropdown cart={cart} pricedProducts={pricedProducts}>
      {children}
    </CartDropdown>
  )
}

export default CartClientWrapper
