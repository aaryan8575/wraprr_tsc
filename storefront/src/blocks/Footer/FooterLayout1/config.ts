import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"
import type { Block } from "payload"
import { linkGroup } from "src/fields/linkGroup"

export const FooterLayout1: Block = {
  slug: "footer-layout-1",
  interfaceName: "FooterLayout1",
  fields: [
    {
      name: "footerLogo",
      type: "upload",
      relationTo: "media",
    },
    // {
    //   name: "navigationLinks",
    //   type: "array",
    //   fields: [
    //     { name: "title", type: "text" },
    //     {
    //       name: "links",
    //       type: "array",
    //       fields: [
    //         { name: "label", type: "text" },
    //         { name: "url", type: "text" },
    //       ],
    //     },
    //   ],
    // },
    {
      name: "columnsLinks",
      type: "array",
      fields: [
        {
          name: "size",
          type: "select",
          defaultValue: "oneThird",
          options: [
            {
              label: "One Fourth",
              value: "oneFourth",
            },
            {
              label: "One Third",
              value: "oneThird",
            },
            {
              label: "Half",
              value: "half",
            },
            {
              label: "Two Thirds",
              value: "twoThirds",
            },
            {
              label: "Full",
              value: "full",
            },
          ],
        },
        {
          name: "columnTitle",
          label: "Column Title",
          type: "text",
        },
        // {
        //   name: "richText",
        //   type: "richText",
        //   editor: lexicalEditor({
        //     features: ({ rootFeatures }) => {
        //       return [
        //         ...rootFeatures,
        //         HeadingFeature({ enabledHeadingSizes: ["h2", "h3", "h4"] }),
        //         FixedToolbarFeature(),
        //         InlineToolbarFeature(),
        //       ]
        //     },
        //   }),
        //   label: false,
        // },
        {
          name: "enableLink",
          type: "checkbox",
        },
        linkGroup({
          overrides: {
            dbName: "footer_link_group",
            admin: {
              condition: (_data, siblingData) => {
                return Boolean(siblingData?.enableLink)
              },
            },
          },
        }),
      ],
    },

    {
      name: "contact",
      type: "group",
      fields: [
        { name: "title", type: "text" },
        { name: "email", type: "email" },
        { name: "whatsappNumber", type: "number" },
        { name: "address", type: "text" },
      ],
    },
    {
      name: "socialLinks",
      type: "array",
      maxRows: 4,
      fields: [
        { name: "url", type: "text" },
        { name: "label", type: "text" },
        { name: "icon", type: "upload", relationTo: "media" },
      ],
    },
  ],
}
