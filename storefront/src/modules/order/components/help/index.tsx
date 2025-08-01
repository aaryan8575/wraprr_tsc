import { Heading } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import React from "react"

const Help = () => {
  return (
    <div className="mt-4">
      <h4 className="text-body text-gray font-light font-dm">Need help?</h4>
      <ul className="flex flex-col text-caption font-dm text-gray font-light">
        <li>
          <LocalizedClientLink href="/contact">Contact</LocalizedClientLink>
        </li>
        <li>
          <LocalizedClientLink href="/contact">
            Returns & Exchanges
          </LocalizedClientLink>
        </li>
      </ul>
    </div>
  )
}

export default Help
