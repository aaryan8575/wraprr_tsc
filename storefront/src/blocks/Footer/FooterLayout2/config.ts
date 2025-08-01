import { Block } from "payload"

export const FooterLayout2: Block = {
  slug: "footer-layout-2",
  interfaceName: "FooterLayout2",
  fields: [
    {
      name: "footerLogo",
      type: "upload",
      relationTo: "media",
    },
  ],
}
