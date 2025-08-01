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

export const Archive: Block = {
  slug: "archive",
  interfaceName: "ArchiveBlock",
  fields: [
    // {
    //   name: "introContent",
    //   type: "richText",
    //   editor: lexicalEditor({
    //     features: ({ rootFeatures }) => {
    //       return [
    //         ...rootFeatures,
    //         HeadingFeature({
    //           enabledHeadingSizes: ["h1", "h2", "h3", "h4"],
    //         }),
    //         TextFontFamilyFeature({
    //           fontFamilies: [
    //             {
    //               value: "Caslon",
    //               label: "Caslon",
    //             },
    //             {
    //               value: "DM Sans",
    //               label: "DM Sans",
    //             },
    //           ],
    //         }),
    //         FixedToolbarFeature(),
    //         InlineToolbarFeature(),
    //         TextSizeFeature(),
    //         TextColorFeature({
    //           colors: ["#FE5E1A", "#0A0A0A", "#FF0000", "#3B3B3B", "#4CAE47"],
    //         }),
    //       ]
    //     },
    //   }),
    //   label: "Intro Content",
    // },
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
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === "collection",
      },
      defaultValue: "posts",
      label: "Collections To Show",
      options: [
        {
          label: "Posts",
          value: "posts",
        },
        {
          label: "Blogs",
          value: "blogs",
        },
        {
          label: "Testimonials",
          value: "testimonials",
        },
        {
          label: "Faqs",
          value: "faqs",
        },
      ],
    },
    {
      name: "categories",
      type: "relationship",
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === "collection",
      },
      hasMany: true,
      label: "Categories To Show",
      relationTo: "categories",
    },
    {
      name: "limit",
      type: "number",
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === "collection",
        step: 1,
      },
      defaultValue: 10,
      label: "Limit",
    },
    {
      name: "pageSize",
      type: "number",
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === "collection",
        step: 1,
      },
      defaultValue: 12,
      label: "PageSize",
    },
    {
      name: "selectedDocs",
      type: "relationship",
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === "selection",
      },
      hasMany: true,
      label: "Selection",
      relationTo: ["posts", "blogs", "testimonials", "faqs"],
    },
  ],
  labels: {
    plural: "Archives",
    singular: "Archive",
  },
}
