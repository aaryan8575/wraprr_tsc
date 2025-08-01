import ProductFeatureModule from "../modules/product-features";
import ProductModule from "@medusajs/medusa/product";
import { defineLink, DefineLinkExport } from "@medusajs/framework/utils";

let link: DefineLinkExport | null = null;

link = defineLink(
  {
    linkable: ProductModule.linkable.product,
    isList: true,
  },
  { linkable: ProductFeatureModule.linkable.productFeatures, isList: true }
);

export default link;
