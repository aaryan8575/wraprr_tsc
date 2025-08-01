"use client"

import { PropsWithChildren, useEffect, useState } from "react"
import { cn } from "src/utilities/ui"

type Props = {
  mobilePosition?: string
  mobileVisibility?: string
  desktopPosition?: string
  desktopVisibility?: string
  tabletPosition?: string
  tabletVisibility?: string
  gap?: number
  flexWrap?: boolean
  divide?: "true" | "false"
} & PropsWithChildren

export const FlexWrapper = ({
  children,
  mobilePosition,
  mobileVisibility,
  desktopPosition,
  desktopVisibility,
  tabletPosition,
  tabletVisibility,
  gap,
  flexWrap,
  divide = "false",
}: Props) => {
  const [position, setPosition] = useState(mobilePosition)
  const [visibility, setVisibility] = useState(mobileVisibility)

  useEffect(() => {
    const updateFlex = () => {
      if (window.innerWidth >= 768) {
        setPosition(desktopPosition)
        setVisibility(desktopVisibility)
      } else if (window.innerWidth >= 640) {
        setPosition(tabletPosition)
        setVisibility(tabletVisibility)
      } else {
        setPosition(mobilePosition)
        setVisibility(mobileVisibility)
      }
    }

    updateFlex()
    window.addEventListener("resize", updateFlex)
    return () => window.removeEventListener("resize", updateFlex)
  }, [
    desktopPosition,
    tabletPosition,
    mobilePosition,
    desktopVisibility,
    tabletVisibility,
    mobileVisibility,
  ])

  return (
    <div
      className={cn(
        flexWrap
          ? `flex items-center flex-wrap w-full`
          : `flex items-center flex-nowrap w-full`,
        {
          ["divide-x divide-black"]: divide === "true",
        }
      )}
      style={{
        display: `${visibility}`,
        gap: `${gap}px`,
        justifyContent: `${position}`,
      }}
    >
      {children}
    </div>
  )
}
