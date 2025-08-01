import { GlobalConfig } from "payload"
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"
import {
  TextColorFeature,
  TextFontFamilyFeature,
  TextSizeFeature,
} from "payload-lexical-typography"

export const OfferSection: GlobalConfig = {
  slug: "offersection",

  fields: [
    {
      name: "offer",
      type: "group",
      fields: [
        {
          name: "textdata",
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
          label: "Offer Text",
        },
        { name: "offerImage", type: "upload", relationTo: "media" },
        { name: "submitButtonText", type: "text" },
      ],
    },
  ],
}
