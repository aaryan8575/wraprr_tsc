import Link from "next/link"
import React from "react"
import { Button } from "src/components/ui/button"
import { CMSLink } from "../Link"
import RichText from "../RichText"
import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"

type Props = {
  blockfor: string | null | undefined
  richText: any
  links: any
}

const SectionHeading = ({ blockfor, richText, links }: Props) => {
  return (
    <div className="px-container flex max-lg:flex-col justify-between gap-8 pt-12">
      <div className="flex max-lg:flex-col gap-2 md:gap-8 lg:gap-12">
        {blockfor && (
          <p className="text-gray text-subtitle text-nowrap pr-10">
            {blockfor}
          </p>
        )}
        {richText && <RichText data={richText as DefaultTypedEditorState} />}
      </div>
      <div className="flex justify-end items-end max-sm:justify-start">
        {links &&
          links.length > 0 &&
          links.map((link: any, index: number) => (
            <CMSLink
              key={index}
              {...link.link}
              className="tracking-wider uppercase underline underline-offset-8"
            />
          ))}
      </div>
    </div>
  )
}

export default SectionHeading
