import { Button, type ButtonProps } from "src/components/ui/button"
import { cn } from "src/utilities/ui"
import Link from "next/link"
import React from "react"

import type { Page, Post } from "src/payload-types"
import { Star } from "lucide-react"

type CMSLinkType = {
  appearance?: "inline" | ButtonProps["variant"]
  children?: React.ReactNode
  className?: string
  label?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: "pages" | "posts"
    value: Page | Post | string | number
  } | null
  size?: ButtonProps["size"] | null
  type?: "custom" | "reference" | null
  url?: string | null
  isRating?: boolean | null
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = "inline",
    children,
    className,
    label,
    newTab,
    reference,
    size: sizeFromProps,
    url,
    isRating,
  } = props

  const href =
    type === "reference" &&
    typeof reference?.value === "object" &&
    reference.value.slug
      ? `${
          reference?.relationTo !== "pages" ? `/${reference?.relationTo}` : ""
        }/${reference.value.slug}`
      : url

  if (!href) return null

  const size = appearance === "link" ? "clear" : sizeFromProps
  const newTabProps = newTab
    ? { rel: "noopener noreferrer", target: "_blank" }
    : {}

  /* Ensure we don't break any styles set by richText */
  if (appearance === "inline") {
    return (
      <Link className={cn(className)} href={href || url || ""} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link
        className={cn("group", className)}
        href={href || url || ""}
        {...newTabProps}
      >
        <span className="flex items-center gap-2">
          {isRating && (
            <Star className="w-5 h-5 fill-secondary stroke-none group-hover:stroke-white" />
          )}
          {label && label}
        </span>{" "}
        {children && children}
      </Link>
    </Button>
  )
}
