import { notFound } from "next/navigation"
import SliderRelatedProducts from "../SliderRelatedProducts"
import { enrichLineItems, retrieveCart } from "@lib/data/cart"
import { getProductsList } from "@lib/data/products"
import { DEFAULT_REGION } from "@lib/util/constant"
import CartClientWrapper from "../cart-dropdown/ClientCartDropdown"

const fetchCart = async () => {
  const cart = await retrieveCart()

  if (!cart) {
    return null
  }

  if (cart?.items?.length) {
    const enrichedItems = await enrichLineItems(cart.items, cart.region_id!)
    cart.items = enrichedItems
  }

  return cart
}

export default async function CartButton() {
  const cart = await fetchCart()
  const {
    response: { products },
  } = await getProductsList({ countryCode: DEFAULT_REGION })

  return (
    <CartClientWrapper cart={cart} pricedProducts={products}>
      {products && products.length > 0 && (
        <SliderRelatedProducts pricedProducts={products} />
      )}
      {/* <SliderRelatedProducts pricedProducts={products} /> */}
    </CartClientWrapper>
  )
}
