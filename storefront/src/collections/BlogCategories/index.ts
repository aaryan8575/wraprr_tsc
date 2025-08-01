import type { CollectionConfig } from "payload"

export const BlogCategories: CollectionConfig = {
  slug: "blogCategories",
  access: {
    read: ({ req }) => {
      return true // or some condition
    },
  },
  admin: {
    useAsTitle: "category_name",
  },
  fields: [
    {
      name: "category_name",
      label: "Category Name",
      type: "text",
      required: true,
      unique: true,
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
