import { MedusaRequest, MedusaResponse } from "@medusajs/framework";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const query = req.scope.resolve("query");

  const { data: productFeatures } = await query.graph({
    entity: "product-features",
    fields: ["*", "products.*"],
  });

  res.send({ product_features: productFeatures });
};
