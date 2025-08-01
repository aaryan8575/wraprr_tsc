import type { Block } from "payload"
import {
  EXPERIMENTAL_TableFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"
import {
  TextFontFamilyFeature,
  TextColorFeature,
  TextSizeFeature,
} from "payload-lexical-typography"

export const AboutUsBlock: Block = {
  slug: "aboutUsBlock",
  interfaceName: "About Us Block",
  fields: [
    {
      name: "introContent",
      type: "richText",
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({
              enabledHeadingSizes: ["h1", "h2", "h3", "h4"],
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
            TextSizeFeature(),
            TextColorFeature({
              colors: ["#FE5E1A", "#0A0A0A", "#FF0000", "#3B3B3B", "#4CAE47"],
            }),
            EXPERIMENTAL_TableFeature(),
          ]
        },
      }),
      label: "Intro Content",
    },
    {
      name: "points",
      type: "array",
      fields: [{ name: "point", type: "text" }],
    },
  ],
}
