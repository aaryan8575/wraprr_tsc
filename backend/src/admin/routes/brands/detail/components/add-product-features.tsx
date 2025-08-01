import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { HttpTypes } from "@medusajs/framework/types";
import { Button, Drawer, Heading, Label, toast } from "@medusajs/ui";
import { Controller, useForm } from "react-hook-form";
import { PencilSquare } from "@medusajs/icons";

import { KeyboundForm } from "../../../../components/common/keybound-form";
import SelectComponent from "../../../../components/common/select";
import ErrorMessage from "../../../../components/common/ErrorMessage";
import { sdk } from "../../../../lib/sdk";
import MultiSelectComponent from "../../../../components/common/multi-select";

const AddProductFeatures = () => {
  const params = useParams();
  const navigate = useNavigate();

  // Fetch product with features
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
    queryKey: ["products", params?.id],
    refetchOnMount: "always",
  });

  // Fetch all available features
  const { data: features } = useQuery<HttpTypes.AdminProduct | any>({
    queryFn: () =>
      sdk.client.fetch(`/admin/product-feature`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }),
    queryKey: ["product_features"],
    refetchOnMount: "always",
  });

  const form = useForm({
    defaultValues: {
      features: data?.product?.features?.map((f: any) => f.id) || [],
    },
  });

  const handleSubmit = async ({ features }: { features: string[] }) => {
    console.log("features submit", features);

    try {
      await sdk.client.fetch<HttpTypes.AdminProductResponse>(
        `/admin/products/${data?.product?.id}`,
        {
          method: "POST",
          body: {
            additional_data: {
              product_features_id: features,
              old_features_ids:
                data?.product?.features?.map((f: any) => f.id) || [],
            },
          },
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      navigate(0);
      toast.success("Features updated successfully...");
    } catch (error: any) {
      console.log("productFeatures error", error);

      toast.error(error.message || "Something went wrong...");
    }
  };

  return (
    <div className="flex items-center justify-between px-6 py-4">
      <Heading level="h2">Product Features</Heading>
      <Drawer>
        <Drawer.Trigger asChild>
          <Button variant="primary">
            <PencilSquare />
          </Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <KeyboundForm
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-1 flex-col"
          >
            <Drawer.Header>
              <Drawer.Title>Edit Product Features</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body className="p-4 flex flex-1">
              <Controller
                rules={{
                  required: "At least one feature is required",
                }}
                control={form.control}
                name="features"
                render={({ field }) => (
                  <div className="flex flex-col w-full gap-2">
                    <Label>Features</Label>
                    <MultiSelectComponent
                      defaultValue={data?.product?.features?.map(
                        (f: any) => f.id
                      )}
                      featureList={features?.product_features}
                      field={field as any}
                      {...field}
                    />
                    <ErrorMessage field={field.name} form={form} />
                  </div>
                )}
              />
            </Drawer.Body>
            <Drawer.Footer>
              <Drawer.Close asChild>
                <Button variant="secondary">Cancel</Button>
              </Drawer.Close>
              <Button type="submit">Save</Button>
            </Drawer.Footer>
          </KeyboundForm>
        </Drawer.Content>
      </Drawer>
    </div>
  );
};

export default AddProductFeatures;
