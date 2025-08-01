import { MediaBlock } from "src/blocks/MediaBlock/config"
import {
  AlignFeature,
  BlocksFeature,
  EXPERIMENTAL_TableFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"
import { Block } from "payload"
import {
  TextColorFeature,
  TextFontFamilyFeature,
  TextSizeFeature,
} from "payload-lexical-typography"

export const RichTextBlock: Block = {
  slug: "richTextBlock",
  interfaceName: "ReachTextBlock",
  fields: [
    { name: "richTextSection", type: "checkbox", defaultValue: false },
    {
      name: "richText",
      type: "richText",
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            AlignFeature(),
            TextSizeFeature(),
            TextColorFeature({
              colors: ["#FFFFFF", "#000000", "#FF0000", "#686868", "#333333"],
            }),
            HeadingFeature({
              enabledHeadingSizes: ["h1", "h2", "h3", "h4", "h5", "h6"],
            }),
            TextFontFamilyFeature({
              fontFamilies: [
                {
                  value: "Caslon",
                  label: "Caslon",
                },
                {
                  value: "DM Sans",
                  label: "DM Sans",
                },
              ],
            }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            BlocksFeature({
              blocks: [MediaBlock],
            }),
            EXPERIMENTAL_TableFeature(),
          ]
        },
      }),
      label: false,
    },
    { name: "maxWidth", type: "number" },
    { name: "isBorder", type: "checkbox", label: "is bordered?" },
  ],
}
