import type { CollectionConfig } from "payload"
import {
  TextColorFeature,
  TextFontFamilyFeature,
  TextSizeFeature,
} from "payload-lexical-typography"
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"

export const SignUpInfo: CollectionConfig = {
  slug: "signUpInfo",
  fields: [
    {
      name: "welcomeText",
      type: "richText",
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({
              enabledHeadingSizes: ["h1", "h2", "h3", "h4", "h5"],
            }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            TextSizeFeature(),
            TextColorFeature({
              colors: ["#FE5E1A", "#0A0A0A", "#FF0000", "#3B3B3B", "#4CAE47"],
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
          ]
        },
      }),
      label: false,
    },
    {
      name: "welcome_image",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "additionalInfo",
      type: "array",
      fields: [
        {
          name: "question",
          type: "text",
        },
        {
          name: "options",
          type: "array",
          fields: [{ name: "option", type: "text" }],
        },
      ],
    },
  ],
}
