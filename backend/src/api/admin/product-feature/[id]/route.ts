import { PRODUCT_FEATURE_MODULE } from "../../../../modules/product-features";
import ProductFeaturesModuleService from "../../../../modules/product-features/service";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError } from "@medusajs/framework/utils";

type PutAdminUpdateProductFeatureType = {
  name?: string;
  icon?: string;
};

export const PUT = async (req: MedusaRequest, res: MedusaResponse) => {
  const productFeatureService: ProductFeaturesModuleService = req.scope.resolve(
    PRODUCT_FEATURE_MODULE
  );
  const { id } = req.params;

  if (!id) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Product feature ID is required."
    );
  }

  if (
    typeof req.body !== "object" ||
    req.body === null ||
    !req.body.hasOwnProperty("name")
  ) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Invalid request body. 'name' property is required."
    );
  }

  const { name, icon } = req.body as { name: string; icon?: string };
  const query = req.scope.resolve("query");

  const { data: featureExists } = await query.graph({
    entity: "product_features",
    fields: ["*"],
    filters: {
      name: name,
    },
  });

  if (featureExists.length > 0 && featureExists[0].id !== id) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Product feature with name " + name + " already exists."
    );
  }

  const productFeature = await productFeatureService.updateProductFeatures({
    id,
    name,
    icon,
  });

  res.send({ product_feature: productFeature });
};

export const DELETE = async (req: MedusaRequest, res: MedusaResponse) => {
  const { id } = req.params;

  if (!id) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Product feature ID is required."
    );
  }

  const productFeatureService: ProductFeaturesModuleService = req.scope.resolve(
    PRODUCT_FEATURE_MODULE
  );

  const query = req.scope.resolve("query");

  // Check if the product feature exists
  const { data: featureExists } = await query.graph({
    entity: "product_features",
    fields: ["*"],
    filters: {
      id: id,
    },
  });

  if (featureExists.length === 0) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      "Product feature not found."
    );
  }

  await productFeatureService.deleteProductFeatures(id);

  console.log("Product feature deleted successfully");

  res.status(200).send({
    message: "Product feature deleted successfully",
  });
};

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const { id } = req.params;

  if (!id) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Product feature ID is required."
    );
  }

  const productFeatureService: ProductFeaturesModuleService = req.scope.resolve(
    PRODUCT_FEATURE_MODULE
  );

  const query = req.scope.resolve("query");

  // Get the specific product feature
  const { data: features } = await query.graph({
    entity: "product_features",
    fields: ["*"],
    filters: {
      id: id,
    },
  });

  if (features.length === 0) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      "Product feature not found."
    );
  }

  res.send({ product_feature: features[0] });
};
