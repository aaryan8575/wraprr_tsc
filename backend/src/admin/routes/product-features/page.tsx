import { defineRouteConfig } from "@medusajs/admin-sdk";
import { Button, Container, Heading } from "@medusajs/ui";
import ProductFeatureList from "./list/page";
import { Link } from "react-router-dom";

import CreateProductFeature from "./create/page";

const ProductFeaturesPage = () => {
  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <Heading level="h2">Product Features List</Heading>
        <Button size="small" variant="secondary" asChild>
          <Link to="create">Create</Link>
        </Button>
      </div>
      <ProductFeatureList />
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "Product Features",
});

export default ProductFeaturesPage;
