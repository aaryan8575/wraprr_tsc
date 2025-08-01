import {
  createProductsWorkflow,
  deleteProductsWorkflow,
  updateProductsWorkflow,
} from "@medusajs/medusa/core-flows";
import { StepResponse } from "@medusajs/framework/workflows-sdk";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import { LinkDefinition } from "@medusajs/framework/types";
import { BRAND_MODULE } from "../../modules/brand";
import BrandModuleService from "../../modules/brand/service";
import ProductFeaturesModuleService from "../../modules/product-features/service";
import { PRODUCT_FEATURE_MODULE } from "../../modules/product-features";

createProductsWorkflow.hooks.productsCreated(
  async ({ products, additional_data }, { container }) => {
    const links: LinkDefinition[] = [];

    // --- Brand linking logic ---
    if (additional_data?.brand_id) {
      const brandModuleService: BrandModuleService =
        container.resolve(BRAND_MODULE);
      await brandModuleService.retrieveBrand(
        additional_data.brand_id as string
      );

      for (const product of products) {
        links.push({
          [Modules.PRODUCT]: {
            product_id: product.id,
          },
          [BRAND_MODULE]: {
            brand_id: additional_data.brand_id,
          },
        });
      }
    }

    // --- Product Feature linking logic ---
    if (additional_data?.product_features_id) {
      const productFeatureModuleService: ProductFeaturesModuleService =
        container.resolve(PRODUCT_FEATURE_MODULE);

      // Ensure product_features_id is always an array
      const featureIds = Array.isArray(additional_data.product_features_id)
        ? additional_data.product_features_id
        : [additional_data.product_features_id];

      for (const featureId of featureIds) {
        await productFeatureModuleService.retrieveProductFeatures(featureId);
      }

      for (const product of products) {
        for (const featureId of featureIds) {
          links.push({
            [Modules.PRODUCT]: {
              product_id: product.id,
            },
            [PRODUCT_FEATURE_MODULE]: {
              product_features_id: featureId,
            },
          });
        }
      }
    }

    if (links.length) {
      const remoteLink = container.resolve("remoteLink");
      const logger = container.resolve("logger");
      await remoteLink.create(links);
      logger.info("Linked brand and/or product feature to products");
      return new StepResponse(links, links);
    }

    return new StepResponse([], []);
  }
);

updateProductsWorkflow.hooks.productsUpdated(
  async ({ products, additional_data }, { container }) => {
    const links: LinkDefinition[] = [];

    console.log("additional_data", additional_data);

    // --- Brand update logic ---
    if (additional_data?.brand_id) {
      const brandModuleService: BrandModuleService =
        container.resolve(BRAND_MODULE);
      await brandModuleService.retrieveBrand(
        additional_data.brand_id as string
      );

      const remoteLink = container.resolve("remoteLink");
      const logger = container.resolve("logger");

      if (additional_data.old_brand_id) {
        await remoteLink.dismiss({
          [Modules.PRODUCT]: {
            product_id: products.map((product) => product.id),
          },
          [BRAND_MODULE]: {
            brand_id: additional_data.old_brand_id as string,
          },
        });
      }

      for (const product of products) {
        links.push({
          [Modules.PRODUCT]: {
            product_id: product.id,
          },
          [BRAND_MODULE]: {
            brand_id: additional_data.brand_id,
          },
        });
      }

      await remoteLink.create(links);

      logger.info("Linked brand to products");
    }

    // --- Product Feature update logic ---
    if (additional_data?.product_features_id) {
      const productFeatureModuleService: ProductFeaturesModuleService =
        container.resolve(PRODUCT_FEATURE_MODULE);

      // Ensure product_features_id is always an array
      const featureIds = Array.isArray(additional_data.product_features_id)
        ? additional_data.product_features_id
        : [additional_data.product_features_id];

      for (const featureId of featureIds) {
        await productFeatureModuleService.retrieveProductFeatures(featureId);
      }

      const remoteLink = container.resolve("remoteLink");
      const logger = container.resolve("logger");

      if (additional_data.old_product_features_id) {
        await remoteLink.dismiss({
          [Modules.PRODUCT]: {
            product_id: products.map((product) => product.id),
          },
          [PRODUCT_FEATURE_MODULE]: {
            product_features_id:
              additional_data.old_product_features_id as string,
          },
        });
      }

      for (const product of products) {
        for (const featureId of featureIds) {
          links.push({
            [Modules.PRODUCT]: {
              product_id: product.id,
            },
            [PRODUCT_FEATURE_MODULE]: {
              product_features_id: featureId,
            },
          });
        }
      }

      console.log("link>>>>>>>>>>>>", links);

      await remoteLink.create(links);

      logger.info("Linked product feature to products");

      // Don't return yet, allow other logic to run as well
    }

    if (links.length) {
      return new StepResponse(links, links);
    }

    // --- Existing sales channel logic ---
    const query = container.resolve("query");
    const remoteLink = container.resolve(ContainerRegistrationKeys.LINK);

    for (let product of products) {
      const { data: prod } = await query.graph({
        entity: "product",
        fields: ["*", "sales_channels.*"],
        filters: {
          id: product.id,
        },
      });
      const { data: store } = await query.graph({
        entity: "store",
        fields: ["*", "default_sales_channel_id"],
      });
      if (
        !prod[0].sales_channels?.some(
          (e) => store[0].default_sales_channel_id == e?.id
        )
      ) {
        const links = {
          [Modules.PRODUCT]: {
            product_id: product.id,
          },
          [Modules.SALES_CHANNEL]: {
            sales_channel_id: store[0].default_sales_channel_id,
          },
        };
        const createdLinks = await remoteLink.create(links);
      }
    }
  }
);

deleteProductsWorkflow.hooks.productsDeleted(async ({ ids }, { container }) => {
  const remoteLink = container.resolve("remoteLink");
  ids.forEach(async (id) => {
    const res = await remoteLink.delete({
      [Modules.PRODUCT]: {
        product_id: id,
      },
    });
  });

  return new StepResponse([]);
});
