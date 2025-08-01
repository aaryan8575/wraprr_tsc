import { defineWidgetConfig } from "@medusajs/admin-sdk";
import { Badge, Container, Tooltip } from "@medusajs/ui";
import { SectionRow } from "../components/common/section";
import { Link, useParams } from "react-router-dom";

import { useQuery } from "@tanstack/react-query";
import { HttpTypes } from "@medusajs/framework/types";
import AddProductBrand from "../routes/brands/detail/components/add-product-brand";
import { sdk } from "../lib/sdk";
import AddProductFeatures from "../routes/brands/detail/components/add-product-features";

const ProductFeaturesWidget = () => {
  const params = useParams();

  const { data } = useQuery<HttpTypes.AdminProduct | any>({
    queryFn: () =>
      sdk.client.fetch(`/admin/products/${params?.id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        query: {
          fields: "product_features.*",
        },
      }),
    queryKey: ["products", params.id],
    refetchOnMount: "always",
  });

  console.log("data>>>>", data?.product?.product_features);

  return (
    <Container className="divide-y p-0">
      <AddProductFeatures />
      <SectionRow
        title={"Product Features"}
        value={
          Array.isArray(data?.product?.product_features) &&
          data?.product?.product_features?.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {data?.product?.product_features?.map((feature: any) => (
                <OrganizationTag
                  key={feature.id}
                  label={feature.name}
                  to={`/product-feature/${feature.id}`}
                />
              ))}
            </div>
          ) : undefined
        }
      />
    </Container>
  );
};

const OrganizationTag = ({ label, to }: { label: string; to: string }) => {
  return (
    <Tooltip content={label}>
      <Badge size="2xsmall" className="block w-fit truncate" asChild>
        <Link to={to}>{label}</Link>
      </Badge>
    </Tooltip>
  );
};

export const config = defineWidgetConfig({
  zone: "product.details.side.after",
});

export default ProductFeaturesWidget;
