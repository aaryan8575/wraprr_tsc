import type { Field } from "payload"

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"

import { linkGroup } from "src/fields/linkGroup"
import {
  TextColorFeature,
  TextFontFamilyFeature,
  TextSizeFeature,
} from "payload-lexical-typography"

export const hero: Field = {
  name: "hero",
  type: "group",
  fields: [
    {
      name: "type",
      type: "select",
      defaultValue: "lowImpact",
      label: "Type",
      options: [
        {
          label: "None",
          value: "none",
        },
        {
          label: "High Impact",
          value: "highImpact",
        },
        {
          label: "Medium Impact",
          value: "mediumImpact",
        },
        {
          label: "Low Impact",
          value: "lowImpact",
        },
      ],
      required: true,
    },
    {
      name: "richText",
      type: "richText",
      admin: {
        condition: (_, { type } = {}) => type !== "mediumImpact",
      },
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
    },
    linkGroup({
      overrides: {
        maxRows: 2,
        admin: {
          condition: (_, { type } = {}) => type !== "mediumImpact",
        },
      },
    }),
    {
      name: "media",
      type: "upload",
      admin: {
        condition: (_, { type } = {}) => ["highImpact"].includes(type),
      },
      relationTo: "media",
      required: true,
    },
    {
      name: "mediaArray",
      type: "array",
      label: "Carousel Banner Data",
      admin: {
        condition: (_, { type } = {}) => type === "mediumImpact",
      },
      fields: [
        {
          name: "image",
          type: "upload",
          label: "Banner Image",
          relationTo: "media",
          required: true,
        },
        {
          name: "bannerHeading",
          label: "Banner Heading",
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
                  colors: [
                    "#FE5E1A",
                    "#0A0A0A",
                    "#FF0000",
                    "#3B3B3B",
                    "#4CAE47",
                  ],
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
        },
        linkGroup({
          overrides: {
            maxRows: 2,
          },
        }),
      ],
    },
  ],
  label: false,
}
