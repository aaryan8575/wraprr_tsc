import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"
import type { Block } from "payload"
import {
  TextColorFeature,
  TextFontFamilyFeature,
  TextSizeFeature,
} from "payload-lexical-typography"

export const TabBlock: Block = {
  slug: "tabBlock",
  interfaceName: "TabBlock",
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          name: "privacyPolicy",
          label: "PrivacyPolicy",
          fields: [
            {
              name: "content",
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
              label: "Content",
            },
            {
              name: "policies",
              label: "Policies",
              type: "array",
              fields: [
                {
                  name: "title",
                  label: "Title",
                  type: "text",
                },
                {
                  name: "description",
                  label: "Description",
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
                },
              ],
            },
          ],
        },
        {
          name: "termscondition",
          label: "Terms & Condition",
          fields: [
            {
              name: "content",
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
              label: "Content",
            },
            {
              name: "terms",
              label: "Terms",
              type: "array",
              fields: [
                {
                  name: "title",
                  type: "text",
                },
                {
                  name: "description",
                  label: "Description",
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
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  labels: {
    plural: "TabBlocks",
    singular: "TabBlocks",
  },
}
