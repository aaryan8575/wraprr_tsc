import { MedusaService } from "@medusajs/framework/utils";
import { ProductFeatures } from "./models/product-features";

class ProductFeaturesModuleService extends MedusaService({
  ProductFeatures,
}) {}

export default ProductFeaturesModuleService;
