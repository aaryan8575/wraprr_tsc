import type { Block, Field } from "payload"

import {
  BlocksFeature,
  EXPERIMENTAL_TableFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"

import { link } from "src/fields/link"
import {
  TextFontFamilyFeature,
  TextColorFeature,
  TextSizeFeature,
} from "payload-lexical-typography"
import { CallToAction } from "../CallToAction/config"
import { Archive } from "../ArchiveBlock/config"
import { MediaBlock } from "../MediaBlock/config"
import { FormBlock } from "../Form/config"
import { RichTextBlock } from "src/components/Payload/RichTextBlock/config"
import { ContactBlock } from "../ContactBlock/config"
import { ColumnsGrid } from "src/components/Payload/ColumnsGrid/config"
import { AboutUsBlock } from "src/components/Payload/AboutUsBlock/config"

const columnFields: Field[] = [
  {
    name: "size",
    type: "select",
    defaultValue: "oneThird",
    options: [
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
    name: "children",
    label: "Children",
    type: "blocks",
    blocks: [
      Archive,
      CallToAction,
      MediaBlock,
      FormBlock,
      RichTextBlock,
      ContactBlock,
      ColumnsGrid,
      AboutUsBlock,
    ],
  },
  // {
  //   name: "richText",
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
  //   label: false,
  // },
  // {
  //   name: "image",
  //   type: "upload",
  //   relationTo: "media",
  // },
  {
    name: "enableLink",
    type: "checkbox",
  },
  link({
    overrides: {
      admin: {
        condition: (_data, siblingData) => {
          return Boolean(siblingData?.enableLink)
        },
      },
    },
  }),
]

export const Content: Block = {
  slug: "content",
  interfaceName: "ContentBlock",
  fields: [
    {
      name: "introContent",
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
            EXPERIMENTAL_TableFeature(),
          ]
        },
      }),
      label: "Intro Content",
    },
    {
      name: "isGrid",
      type: "checkbox",
    },
    {
      name: "columns",
      type: "array",
      admin: {
        initCollapsed: true,
      },
      fields: columnFields,
    },
  ],
}
