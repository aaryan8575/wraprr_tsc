import type { CollectionConfig } from "payload"

import { authenticated } from "../../access/authenticated"
import { authenticatedOrPublished } from "../../access/authenticatedOrPublished"
import { generatePreviewPath } from "../../utilities/generatePreviewPath"
import { slugField } from "../../fields/slug"

export const Faqs: CollectionConfig<"faqs"> = {
  slug: "faqs",
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  admin: {
    defaultColumns: ["question", "draft", "updatedAt"],
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === "string" ? data.slug : "",
          collection: "faqs",
          req,
        })

        return path
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === "string" ? data.slug : "",
        collection: "faqs",
        req,
      }),
    useAsTitle: "slug",
  },
  fields: [
    {
      name: "question",
      type: "text",
      required: true,
    },
    { name: "answer", type: "text", required: true },
    { name: "draft", type: "checkbox", defaultValue: false },
    // {
    //   type: "tabs",
    //   tabs: [
    //     {
    //       fields: [hero],
    //       label: "Hero",
    //     },
    //     {
    //       fields: [
    //         {
    //           name: "layout",
    //           type: "blocks",
    //           blocks: [
    //             Banner,
    //             CallToAction,
    //             Content,
    //             MediaBlock,
    //             Heading,
    //             SeparatorComponent,
    //           ],
    //           required: true,
    //           admin: {
    //             initCollapsed: true,
    //           },
    //         },
    //       ],
    //       label: "Content",
    //     },
    //     {
    //       name: "meta",
    //       label: "SEO",
    //       fields: [
    //         OverviewField({
    //           titlePath: "meta.title",
    //           descriptionPath: "meta.description",
    //           imagePath: "meta.image",
    //         }),
    //         MetaTitleField({
    //           hasGenerateFn: true,
    //         }),
    //         MetaImageField({
    //           relationTo: "media",
    //         }),

    //         MetaDescriptionField({}),
    //         PreviewField({
    //           // if the `generateUrl` function is configured
    //           hasGenerateFn: true,

    //           // field paths to match the target field for data
    //           titlePath: "meta.title",
    //           descriptionPath: "meta.description",
    //         }),
    //       ],
    //     },
    //   ],
    // },
    {
      name: "publishedAt",
      type: "date",
      admin: {
        position: "sidebar",
      },
    },
    ...slugField(),
  ],
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
