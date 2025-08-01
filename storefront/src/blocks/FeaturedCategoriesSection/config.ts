import type { Block } from "payload"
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
import { linkGroup } from "src/fields/linkGroup"

export const FeaturedCategoriesSection: Block = {
  slug: "featuredCategories",
  interfaceName: "FeaturedCategoriesSection",
  fields: [
    {
      name: "populateBy",
      type: "select",
      defaultValue: "collection",
      options: [
        {
          label: "Collection",
          value: "collection",
        },
        {
          label: "Individual Selection",
          value: "selection",
        },
      ],
    },
    {
      name: "limit",
      type: "number",
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === "collection",
      },
      defaultValue: 10,
      label: "Limit",
    },
    {
      name: "customInput",
      type: "json",
      label: "Custom Input",
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === "selection",
        components: {
          Field: {
            path: "src/components/Payload/CustomCategoriesComponent/index.tsx",
          },
        },
      },
      required: true,
    },
    {
      name: "discountBox",
      label: "Discount Box",
      type: "richText",
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({
              enabledHeadingSizes: ["h1", "h2", "h3", "h4", "h5"],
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
    },
    linkGroup({
      appearances: ["default", "outline", "link"],
      overrides: {
        maxRows: 2,
      },
    }),
  ],
  labels: {
    plural: "FeaturedCategories",
    singular: "FeaturedCategory",
  },
}
