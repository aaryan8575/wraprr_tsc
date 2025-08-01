"use client"

import { PropsWithChildren, useEffect, useState } from "react"
import { cn } from "src/utilities/ui"

type Props = {
  borderColor?: string
  backgroundColor?: string
  borderWidth?: number | null
  borderRadius?: number | null
  mobilePosition: string
  mobileVisibility: string
  desktopPosition: string
  desktopVisibility: string
  tabletPosition: string
  tabletVisibility: string
  gap: number
  divide: "true" | "false"
} & PropsWithChildren

export const ColumnsWrapper = ({
  borderColor,
  backgroundColor,
  borderWidth,
  borderRadius,
  children,
  mobilePosition,
  mobileVisibility,
  desktopPosition,
  desktopVisibility,
  tabletPosition,
  tabletVisibility,
  gap,
  divide = "false",
}: Props) => {
  const [position, setPosition] = useState(mobilePosition)
  const [visibility, setVisibility] = useState(mobileVisibility)

  useEffect(() => {
    const updateColumns = () => {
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

    updateColumns()
    window.addEventListener("resize", updateColumns)
    return () => window.removeEventListener("resize", updateColumns)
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
      className={cn(`flex-col`, {
        ["divide-y divide-black"]: divide === "true",
      })}
      style={{
        backgroundColor,
        borderColor,
        display: `${visibility}`,
        gap: `${gap}px`,
        alignItems: `${position}`,
        borderRadius: `${borderRadius}px`,
        borderWidth: `${borderWidth}px`,
      }}
    >
      {children}
    </div>
  )
}
