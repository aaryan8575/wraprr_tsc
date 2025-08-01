import React from "react"
import { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical"
import RichText from "src/components/RichText"

type Props = {
  richText: SerializedEditorState
  richTextSection: boolean
  maxWidth: number
  isBorder: boolean
}

export const RichTextBlock = ({
  richText,
  richTextSection,
  maxWidth,
  isBorder,
}: Props) => {
  return (
    <div className={richTextSection ? `` : `max-sm:px-4`}>
      <div
        className={richTextSection ? `px-container` : ``}
        style={{
          maxWidth: maxWidth ? `${maxWidth}px` : "100%",
          width: "100%",
          margin: maxWidth ? "auto" : "0px",
          borderWidth: isBorder ? "1px" : "0px",
          borderColor: "#000",
          padding: isBorder ? "20px" : "0px",
        }}
      >
        <RichText data={richText} enableGutter={false} />
      </div>
    </div>
  )
}
