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

export const FeaturedProductsSection: Block = {
  slug: "featuredProducts",
  interfaceName: "FeaturedProductsSection",
  fields: [
    {
      name: "isRelatedProducts",
      label: "Is for Related Products",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "relatedProductsHeading",
      type: "richText",
      admin: {
        condition: (_, { isRelatedProducts }) => isRelatedProducts,
      },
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
    },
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
      name: "relationTo",
      type: "select",
      defaultValue: "collection",
      label: "To Show",
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === "collection",
      },
      options: [
        {
          label: "Collection",
          value: "collection",
        },
        {
          label: "Categories",
          value: "categories",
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
        components: {
          Field: {
            path: "src/components/Payload/CustomComponent/index.tsx",
          },
        },
      },
      required: true,
    },
  ],
  labels: {
    plural: "FeaturedProducts",
    singular: "FeaturedProduct",
  },
}
