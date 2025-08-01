"use client"

import { convertToLocale } from "@lib/util/money"
import { InformationCircleSolid } from "@medusajs/icons"
import { Tooltip } from "@medusajs/ui"
import React from "react"

type CartTotalsProps = {
  totals: {
    total?: number | null
    subtotal?: number | null
    item_subtotal?: number | null
    tax_total?: number | null
    shipping_subtotal?: number | null
    shipping_total?: number | null
    discount_total?: number | null
    gift_card_total?: number | null
    currency_code: string
  }
}

const CartTotals: React.FC<CartTotalsProps> = ({ totals }) => {
  const {
    currency_code,
    total,
    subtotal,
    item_subtotal,
    tax_total,
    shipping_subtotal,
    shipping_total,
    discount_total,
    gift_card_total,
  } = totals
  console.log({ totals })

  return (
    <div className="py-4">
      <div className="flex flex-col gap-y-2 txt-medium text-ui-fg-subtle text-md">
        <div className="flex gap-2 items-center justify-between font-dm">
          <span className="font-light">Subtotal(excl. shopping and taxes)</span>
          <span
            data-testid="cart-subtotal"
            data-value={subtotal || 0}
            className="text-end"
          >
            {currency_code.toUpperCase()} {item_subtotal?.toFixed(2) ?? 0}
            {/* {convertToLocale({ amount: subtotal ?? 0, currency_code })} */}
          </span>
        </div>
        {!!discount_total && (
          <div className="flex items-center justify-between">
            <span>Discount</span>
            <span
              className="text-ui-fg-interactive"
              data-testid="cart-discount"
              data-value={discount_total || 0}
            >
              - {currency_code.toUpperCase()} {discount_total.toFixed(2) ?? 0}
              {/* {convertToLocale({ amount: discount_total ?? 0, currency_code })} */}
            </span>
          </div>
        )}
        <div className="flex gap-2 items-center justify-between">
          <span>Shipping</span>
          <span data-testid="cart-shipping" data-value={shipping_total || 0}>
            {shipping_total === 0
              ? "Free"
              : `${currency_code.toUpperCase()} ${
                  shipping_subtotal?.toFixed(2) ?? 0
                }`}
            {/* Or, if you want to use convertToLocale:
                shipping_total === 0
                  ? "Free"
                  : convertToLocale({ amount: shipping_total ?? 0, currency_code })
            */}
          </span>
        </div>
        <div className="flex gap-2 justify-between">
          <span className="flex gap-x-1 items-center ">Taxes</span>
          <span data-testid="cart-taxes" data-value={tax_total || 0}>
            {currency_code.toUpperCase()} {tax_total?.toFixed(2) ?? 0}
            {/* {convertToLocale({ amount: tax_total ?? 0, currency_code })} */}
          </span>
        </div>
        {!!gift_card_total && (
          <div className="flex items-center justify-between">
            <span>Gift card</span>
            <span
              className="text-ui-fg-interactive"
              data-testid="cart-gift-card-amount"
              data-value={gift_card_total || 0}
            >
              - {currency_code.toUpperCase()} {gift_card_total?.toFixed(2) ?? 0}
              {/* {convertToLocale({ amount: gift_card_total ?? 0, currency_code })} */}
            </span>
          </div>
        )}
      </div>
      <div className="h-px w-full border-b border-gray-200 my-4 sm:my-6" />
      <div className="flex items-center justify-between font-dm font-bold text-black">
        <span className="flex gap-x-1 items-center">Total</span>
        <span
          className="text-sm"
          data-testid="cart-total"
          data-value={total || 0}
        >
          {currency_code.toUpperCase()} {total?.toFixed(2) ?? 0}
          {/* {convertToLocale({ amount: total ?? 0, currency_code })} */}
        </span>
      </div>

      {/* <div className="h-px w-full border-b border-gray-200 mt-4" /> */}
    </div>
  )
}

export default CartTotals
