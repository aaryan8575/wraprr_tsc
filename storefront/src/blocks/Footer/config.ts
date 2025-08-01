import { GlobalConfig } from "payload"
import { FooterLayout1 } from "./FooterLayout1/config"
import { revalidateFooter } from "./hooks/revalidateFooter"
import { FooterLayout2 } from "./FooterLayout2/config"

export const FooterLayouts: GlobalConfig = {
  slug: "footer",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "layout",
      type: "blocks",
      blocks: [FooterLayout1, FooterLayout2],
      maxRows: 1,
      required: true,
      admin: {
        initCollapsed: true,
      },
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
