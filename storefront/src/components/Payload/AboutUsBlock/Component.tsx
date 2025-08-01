import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"
import { ArrowBigRight, ArrowRight } from "lucide-react"
import React from "react"
import RichText from "src/components/RichText"

type Props = {
  introContent?: any
  points?: any
}

export const AboutUsBlock: React.FC<Props> = ({ points, introContent }) => {
  return (
    <div className="border border-black divide-y divide-black bg-white">
      <div className="p-4">
        <RichText data={introContent} />
      </div>
      {points &&
        points.length > 0 &&
        points.map((item) => (
          <div className="flex gap-2 items-center px-4 py-2">
            <ArrowRight />
            <p>{item.point}</p>
          </div>
        ))}
    </div>
  )
}
