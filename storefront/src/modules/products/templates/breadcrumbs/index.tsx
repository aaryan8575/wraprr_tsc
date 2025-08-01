"use client"

import { DEFAULT_REGION } from "@lib/util/constant"
import { usePathname } from "next/navigation"
import React from "react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "src/components/ui/breadcrumbs"

const Breadcrumbs = () => {
  const countryCode = DEFAULT_REGION
  const pathname = usePathname()
  const pathnameArray = pathname
    ?.split("/")
    .filter((x, i) => x !== countryCode && i !== 0)

  const categoryLinks = pathnameArray.map((x, i) => {
    return {
      name: x,
      href: pathnameArray[i - 1] ? `/${pathnameArray[i - 1]}/${x}` : `/${x}`,
    }
  })
  const breadcrumbs = [...categoryLinks]
  return (
    <Breadcrumb className="font-sans-serif">
      <BreadcrumbList>
        {breadcrumbs.map((x, i) => {
          const isLast = i === breadcrumbs?.length - 1
          const Element = isLast ? "span" : BreadcrumbLink
          return (
            <BreadcrumbItem key={x.href}>
              <Element
                className={`capitalize ${
                  i < breadcrumbs?.length - 1 ? "text-primary" : "text-grey-40"
                }`}
                href={x.href}
              >
                {x.name}
              </Element>
              {i < breadcrumbs?.length - 1 && (
                <div className="text-black">/</div>
              )}
            </BreadcrumbItem>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default Breadcrumbs
