"use client"

import { PropsWithChildren, useEffect, useState } from "react"
import { HttpTypes } from "@medusajs/types"
import { cn } from "src/utilities/ui"

type Props = {
  gridSection: "false" | "true"
  mobileGrid: string
  desktopGrid: string
  tabletGrid: string
  mobilePosition: string
  desktopPosition: string
  tabletPosition: string
  desktopLegibility: string
  tabletLegibility: string
  mobileLegibility: string
  gap: string
  region: HttpTypes.StoreRegion
  maxWidth?: number
  isBorder?: boolean
} & PropsWithChildren

export const GridWrapper = ({
  children,
  gridSection = "false",
  mobileGrid,
  desktopGrid,
  tabletGrid,
  maxWidth,
  gap,
  region,
  mobilePosition,
  desktopPosition,
  tabletPosition,
  desktopLegibility,
  tabletLegibility,
  mobileLegibility,
  isBorder,
}: Props) => {
  const [columns, setColumns] = useState(mobileGrid)
  const [position, setPosition] = useState(mobilePosition)
  const [legibility, setLegibility] = useState(mobileLegibility)

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 768) {
        setColumns(desktopGrid)
        setPosition(desktopPosition)
        setLegibility(desktopLegibility)
      } else if (window.innerWidth >= 640) {
        setColumns(tabletGrid)
        setPosition(tabletPosition)
        setLegibility(tabletLegibility)
      } else {
        setColumns(mobileGrid)
        setPosition(mobilePosition)
        setLegibility(mobileLegibility)
      }
    }

    updateColumns()
    window.addEventListener("resize", updateColumns)
    return () => window.removeEventListener("resize", updateColumns)
  }, [
    desktopGrid,
    tabletGrid,
    mobileGrid,
    desktopLegibility,
    tabletLegibility,
    mobileLegibility,
  ])

  return (
    <div
      style={{
        ...(position && position !== "justify"
          ? { justifyItems: position }
          : {}),
      }}
    >
      <div
        className={cn(``, {
          "px-container py-12": gridSection === "true",
        })}
      >
        <div
          // className="bg-black border border-black"
          className={isBorder ? "bg-black border border-black" : ""}
          style={{
            display: `${legibility}`,
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gap: `${gap}px`,
            maxWidth: maxWidth ? `${maxWidth}px` : "100%",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
