import { getCachedGlobal } from "src/utilities/getGlobals"
import PayloadOfferSection from "./PayloadOfferSection"
import { Offersection } from "src/payload-types"

const OfferSection = async () => {
  const offerData = (await getCachedGlobal("offersection", 1)()) as Offersection

  return <PayloadOfferSection offer={offerData.offer} />
}

export default OfferSection
