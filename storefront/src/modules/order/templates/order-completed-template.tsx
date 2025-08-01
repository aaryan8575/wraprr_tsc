import { Heading } from "@medusajs/ui"
import { cookies } from "next/headers"

import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OnboardingCta from "@modules/order/components/onboarding-cta"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  const isOnboarding = cookies().get("_medusa_onboarding")?.value === "true"

  return (
    <section className="py-6 min-h-[calc(100vh-64px)]">
      <div className="flex flex-col justify-center items-center gap-y-10 h-full w-full border border-black p-4 sm:p-8">
        {isOnboarding && <OnboardingCta orderId={order.id} />}
        <div
          className="flex flex-col gap-4 h-full bg-white w-full"
          data-testid="order-complete-container"
        >
          <h1 className="flex flex-col gap-y-3 text-heading2 font-caslon font-medium mb-4">
            <span>Thank you!</span>
            <span>Your order was placed successfully.</span>
          </h1>
          <OrderDetails order={order} />
          <h2 className="flex flex-row text-heading3 font-caslon font-medium py-4">
            Summary
          </h2>
          <Items items={order.items} />
          <div>
            <div className="h-px w-full border-b border-gray-200 mt-2" />
            <CartTotals totals={order} />
            <div className="h-px w-full border-b border-gray-200 mt-2" />
          </div>
          <ShippingDetails order={order} />
          <PaymentDetails order={order} />
          <Help />
        </div>
      </div>
    </section>
  )
}
