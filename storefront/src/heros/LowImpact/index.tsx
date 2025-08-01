import React from "react"

import type { Page } from "src/payload-types"

import RichText from "src/components/RichText"

type LowImpactHeroType =
  | {
      children?: React.ReactNode
      richText?: never
    }
  | (Omit<Page["hero"], "richText"> & {
      children?: never
      richText?: Page["hero"]["richText"]
    })

export const LowImpactHero: React.FC<LowImpactHeroType> = ({
  children,
  richText,
}) => {
  return (
    <div className="px-container">
      <div className="max-w-[48rem] px-2">
        {children ||
          (richText && <RichText data={richText} enableGutter={false} />)}
      </div>
    </div>
  )
}
