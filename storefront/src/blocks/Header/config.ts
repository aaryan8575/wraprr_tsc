import { GlobalConfig } from "payload"
import { linkGroup } from "src/fields/linkGroup"

export const Header: GlobalConfig = {
  slug: "header",

  fields: [
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "productSelect",
      type: "array",
      fields: [
        { name: "title", type: "text" },
        { name: "link", type: "text" },
      ],
    },
    linkGroup({
      appearances: ["default", "outline", "link", "ternery"],
      overrides: {
        label: "Explore Button",
        maxRows: 1,
      },
    }),
    {
      name: "navlinks",
      type: "array",
      fields: [
        { name: "linkTitle", type: "text" },
        { name: "linkUrl", type: "text" },
        {
          type: "group",
          fields: [
            {
              name: "cards",
              type: "array",
              maxRows: 3,
              fields: [
                { name: "image", type: "upload", relationTo: "media" },
                { name: "cardLabel", type: "text" },
                { name: "cardUrl", type: "text" },
              ],
            },
            {
              name: "otherLinks",
              type: "group",
              fields: [
                linkGroup({
                  appearances: ["default", "outline", "link", "ternery"],
                }),
              ],
            },
          ],
        },
      ],
    },
  ],
}
