import { PRODUCT_FEATURE_MODULE } from "../../../modules/product-features";
import ProductFeaturesModuleService from "../../../modules/product-features/service";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";

type PostAdminCreateProductFeatureType = {
  name: string;
  icon?: string;
};

export const POST = async (
  req: MedusaRequest<PostAdminCreateProductFeatureType>,
  res: MedusaResponse
) => {
  const { name, icon } = req.body;

  const productFeatureService: ProductFeaturesModuleService = req.scope.resolve(
    PRODUCT_FEATURE_MODULE
  );

  const query = req.scope.resolve("query");

  const { data: featureExists } = await query.graph({
    entity: "product_features",
    fields: ["*"],
    filters: {
      name: name,
    },
  });

  if (featureExists.length > 0) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Product feature with name " + name + " already exists."
    );
  }
  const productFeature = await productFeatureService.createProductFeatures(
    req.body
  );

  res.send({ product_feature: productFeature });
};

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const productFeatureModuleService: ProductFeaturesModuleService =
    req.scope.resolve(PRODUCT_FEATURE_MODULE);
  const productFeatures =
    await productFeatureModuleService.listProductFeatures();

  res.send({
    product_features: productFeatures,
  });
};
