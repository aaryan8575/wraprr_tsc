import { Module } from "@medusajs/framework/utils";
import ProductFeaturesModuleService from "./service";

export const PRODUCT_FEATURE_MODULE = "product_feature";

export default Module(PRODUCT_FEATURE_MODULE, {
  service: ProductFeaturesModuleService,
});
