import { Button, Text } from "@medusajs/ui"

import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"

const CheckoutSummary = ({ cart }: { cart: any }) => {
  return (
    <div className="flex flex-col small:py-0 border border-black">
      <div className="flex items-center px-4 pt-4 gap-4">
        <p className="font-dm font-bold text-2xl">In your cart</p>
        <p className="border p-2 py-1 text-gray border-gray text-xs">
          {cart?.items?.length} Products
        </p>
      </div>
      <div className="w-full bg-white flex flex-col divide-y divide-black">
        <ItemsPreviewTemplate items={cart?.items} />
        <DiscountCode cart={cart} />
        <div className="px-2 sm:px-4">
          <CartTotals totals={cart} />
        </div>
      </div>
      <div className="flex flex-col gap-4 py-2 border-t border-black">
        <Text className="self-center text-gray-400">
          Powered by suppliers | Terms | Privacy{" "}
        </Text>
      </div>
    </div>
  )
}

export default CheckoutSummary
