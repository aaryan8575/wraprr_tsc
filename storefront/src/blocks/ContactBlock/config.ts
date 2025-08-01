import { Block } from "payload"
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

export const ContactBlock: Block = {
  slug: "contactBlock",

  fields: [
    {
      name: "richText",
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
      label: "Offer Text",
    },
    // {
    //   name: "contact_data",
    //   type: "array",
    //   fields: [
    //     {
    //       name: "contactIcon",
    //       label: "Icon",
    //       type: "upload",
    //       relationTo: "media",
    //     },
    //     { name: "contacttext", type: "text", label: "Contact" },
    //     {
    //       name: "link",
    //       label: "Link",
    //       type: "text",
    //     },
    //   ],
    // },
    {
      name: "socialData",
      type: "group",
      fields: [
        {
          name: "richText",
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
        // {
        //   name: "socialIcons",
        //   type: "array",
        //   fields: [
        //     {
        //       name: "icon",
        //       label: "Icon",
        //       type: "upload",
        //       relationTo: "media",
        //     },
        //     {
        //       name: "link",
        //       label: "Link",
        //       type: "text",
        //     },
        //   ],
        // },
      ],
    },
  ],
}
