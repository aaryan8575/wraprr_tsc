import type { Block } from "payload"

import {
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

export const Banner: Block = {
  slug: "banner",
  fields: [
    {
      name: "style",
      type: "select",
      defaultValue: "info",
      options: [
        { label: "Info", value: "info" },
        { label: "Warning", value: "warning" },
        { label: "Error", value: "error" },
        { label: "Success", value: "success" },
      ],
      required: true,
    },
    {
      name: "content",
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
          ]
        },
      }),
      label: false,
      required: true,
    },
  ],
  interfaceName: "BannerBlock",
}
