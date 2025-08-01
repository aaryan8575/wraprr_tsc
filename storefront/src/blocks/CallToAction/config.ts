import type { Block } from "payload"

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"

import { linkGroup } from "../../fields/linkGroup"
import {
  TextColorFeature,
  TextFontFamilyFeature,
  TextSizeFeature,
} from "payload-lexical-typography"

export const CallToAction: Block = {
  slug: "cta",
  interfaceName: "CallToActionBlock",
  fields: [
    {
      name: "select",
      type: "select",
      options: [
        {
          label: "Section Heading",
          value: "section_heading",
        },
        {
          label: "Purpose section",
          value: "purpose_section",
        },
        {
          label: "How it works section",
          value: "how_it_works_section",
        },
        {
          label: "Other section",
          value: "other_section",
        },
        {
          label: "Why us section",
          value: "why_us_section",
        },
        {
          label: "Product features",
          value: "product_features",
        },
      ],
    },
    {
      name: "blockfor",
      label: "Block For",
      type: "text",
      admin: {
        condition: (_, { select }) => {
          return select === "section_heading"
        },
      },
    },
    {
      name: "richText",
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
      name: "tabs",
      type: "array",
      admin: {
        condition: (_, { select }) => {
          return select === "how_it_works_section"
        },
      },
      fields: [
        {
          name: "tabTitle",
          type: "text",
          label: "Tab Title",
          required: true,
        },
        {
          name: "tabIcon",
          type: "upload",
          relationTo: "media",
          label: "Tab Icon",
        },
        {
          name: "tabData",
          type: "array",
          fields: [
            {
              name: "tabContent",
              type: "richText",
              label: "Tab Content",
              required: true,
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
              name: "contentImage",
              type: "upload",
              relationTo: "media",
              label: "Content Image",
            },
          ],
        },
      ],
    },
    {
      name: "points",
      type: "array",
      fields: [
        {
          name: "point",
          type: "text",
          label: "Point",
        },
      ],
      admin: {
        condition: (_, { select }) => {
          return select === "purpose_section"
        },
      },
    },
    {
      name: "images",
      type: "array",
      maxRows: 2,
      admin: {
        condition: (_, { select }) => {
          return (
            select !== "how_it_works_section" && select !== "section_heading"
          )
        },
      },
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
        },
      ],
    },
    {
      name: "keypoints",
      type: "array",
      admin: {
        condition: (_, { select }) => {
          return select === "why_us_section"
        },
      },
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
        },
        {
          name: "richText",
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
          label: false,
        },
      ],
    },
    linkGroup({
      appearances: ["default", "outline", "link"],
      overrides: {
        admin: {
          condition: (_, { select }) => {
            return (
              select !== "how_it_works_section" && select !== "product_features"
            )
          },
        },
        maxRows: 2,
      },
    }),
    {
      name: "patners",
      type: "group",
      admin: {
        condition: (_, { select }) => {
          return select === "why_us_section"
        },
      },
      fields: [
        {
          name: "title",
          type: "text",
        },
        {
          name: "partnerImages",
          type: "array",
          fields: [
            {
              name: "image",
              type: "upload",
              relationTo: "media",
            },
          ],
        },
      ],
    },
  ],
  labels: {
    plural: "Calls to Action",
    singular: "Call to Action",
  },
}
