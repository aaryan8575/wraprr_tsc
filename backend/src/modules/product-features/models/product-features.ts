import { model } from "@medusajs/framework/utils";

export const ProductFeatures = model.define("product-features", {
  id: model.id().primaryKey(),
  name: model.text(),
  icon: model.text().nullable(),
});
