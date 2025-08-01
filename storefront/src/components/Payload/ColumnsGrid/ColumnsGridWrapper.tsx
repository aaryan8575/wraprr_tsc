"use client"

import { PropsWithChildren } from "react"

type Props = {
  gap: number
  noOfColumns: number
  isBorder?: boolean
} & PropsWithChildren

export const ColumnsGridWrapper = ({
  children,
  gap,
  noOfColumns,
  isBorder,
}: Props) => {
  return (
    <div
      style={{
        columns: noOfColumns,
        columnGap: `${gap}px`,
      }}
    >
      {children}
    </div>
  )
}
