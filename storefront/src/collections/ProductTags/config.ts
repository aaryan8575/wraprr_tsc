import type { CollectionConfig } from "payload"

export const ProductTags: CollectionConfig = {
  slug: "productTags",
  admin: {
    useAsTitle: "product_tag_name",
  },
  fields: [
    {
      name: "product_tag_name",
      type: "text",
      required: true,
    },
  ],
}
