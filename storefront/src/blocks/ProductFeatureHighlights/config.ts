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

export const ProductFeatureHighlights: Block = {
  slug: "productHighlights",
  interfaceName: "ProductFeatureHighlights",
  fields: [
    {
      name: "highlights",
      type: "array",
      label: "Product Highlights",
      fields: [
        {
          name: "title",
          type: "text",
          label: "Title",
        },
        {
          name: "content",
          type: "richText",
          label: "Content",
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
                  colors: [
                    "#FE5E1A",
                    "#0A0A0A",
                    "#FF0000",
                    "#3B3B3B",
                    "#4CAE47",
                  ],
                }),
              ]
            },
          }),
        },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          label: "Image",
        },
      ],
    },
  ],
  labels: {
    plural: "ProductFeatureHighlights",
    singular: "ProductFeatureHighlight",
  },
}
