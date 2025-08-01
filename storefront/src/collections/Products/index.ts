import type { CollectionConfig } from "payload"
import { generatePreviewPath } from "../../utilities/generatePreviewPath"
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from "@payloadcms/plugin-seo/fields"
import { CallToAction } from "src/blocks/CallToAction/config"
import { Content } from "src/blocks/Content/config"
import { Grid } from "src/components/Grid/config"
import { Archive } from "src/blocks/ArchiveBlock/config"
import { MediaBlock } from "src/blocks/MediaBlock/config"
import { FormBlock } from "src/blocks/Form/config"
import { GeneralLayout1 } from "src/blocks/ProductGeneralSection/GeneralLayout1/config"
import { GeneralLayout2 } from "src/blocks/ProductGeneralSection/GeneralLayout2/config"
import { FeaturedProductsSection } from "src/blocks/FeaturedProductsSection/config"
import { ProductFeatureHighlights } from "src/blocks/ProductFeatureHighlights/config"

export const Products: CollectionConfig<"products"> = {
  slug: "products",
  access: {
    read: ({ req }) => {
      return true // or some condition
    },
  },
  admin: {
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === "string" ? data.slug : "",
          collection: "products",
          req,
        })

        return path
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === "string" ? data.slug : "",
        collection: "products",
        req,
      }),
  },
  fields: [
    {
      name: "product_handle",
      label: "Product",
      type: "text",
      required: true,
      unique: true,
      admin: {
        components: {
          Field: {
            path: "src/components/Payload/CustomProductComponent/index.tsx",
          },
        },
      },
    },
    {
      name: "product_tag",
      type: "relationship",
      relationTo: "productTags",
      hasMany: false,
    },
    {
      type: "tabs",
      tabs: [
        {
          name: "general",
          label: "General Info",
          fields: [
            {
              name: "General",
              type: "blocks",
              maxRows: 1,
              required: true,
              defaultValue: [
                {
                  blockName: null,
                  blockType: "generallayout1",
                },
              ],
              blocks: [GeneralLayout1, GeneralLayout2],
            },
          ],
        },
        {
          name: "detail",
          label: "Additional Details",
          fields: [
            {
              name: "Details",
              type: "blocks",
              blocks: [
                Content,
                CallToAction,
                Grid,
                Archive,
                MediaBlock,
                FormBlock,
                FeaturedProductsSection,
                ProductFeatureHighlights,
              ],
            },
          ],
        },
        {
          name: "meta",
          label: "SEO",
          fields: [
            OverviewField({
              titlePath: "meta.title",
              descriptionPath: "meta.description",
              imagePath: "meta.image",
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: "media",
            }),

            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: "meta.title",
              descriptionPath: "meta.description",
            }),
          ],
        },
      ],
    },
    {
      name: "publishedAt",
      type: "date",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
        position: "sidebar",
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === "published" && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
  ],
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
