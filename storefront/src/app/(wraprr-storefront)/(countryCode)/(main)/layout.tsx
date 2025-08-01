import { Metadata } from "next"

import Footer from "@modules/layout/templates/footer"
import Nav from "@modules/layout/templates/nav"
import { getBaseURL } from "@lib/util/env"
import { FinalPayLoadFooter } from "src/blocks/Footer/Component"
import { HttpTypes } from "@medusajs/types"
import OfferSection from "src/blocks/OfferSection/Component"
import Header from "src/blocks/Header/Component"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default async function PageLayout(props: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {/* <Nav /> */}
      <Header />
      {props.children}
      {/* <Footer /> */}
      <OfferSection />
      <FinalPayLoadFooter region={{} as HttpTypes.StoreRegion} />
    </div>
  )
}
