import {
  Button,
  FocusModal,
  Heading,
  Input,
  Label,
  Text,
  toast,
} from "@medusajs/ui";
import ErrorMessage from "../../../components/common/ErrorMessage";
import { KeyboundForm } from "../../../components/common/keybound-form";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import ImageUpload from "../../../../components/Form/ImageUpload";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RouteFocusModal } from "../../../components/common/modals";

const CreateProductFeatureSchema = z.object({
  name: z.string().min(1, "Feature name is required"),
  icon: z.any().optional(),
});

type FormValues = z.infer<typeof CreateProductFeatureSchema>;

const createProductFeature = async (data: { name: string; icon?: string }) => {
  try {
    const response = await fetch(`/admin/product-feature`, {
      method: "POST",
      body: JSON.stringify(data),
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to create product feature");
    }

    const res = await response.json();
    return res;
  } catch (error) {
    throw error;
  }
};

const uploadIcon = async (file: File): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append("files", file);

    const response = await fetch("/admin/uploads", {
      method: "POST",
      body: formData,
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Failed to upload icon");
    }

    const result = await response.json();
    return result.files[0].url;
  } catch (error) {
    throw error;
  }
};

export function CreateProductFeature() {
  const form = useForm<FormValues>();
  const navigate = useNavigate();

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      let iconUrl: string | undefined;

      if (values.icon?.file) {
        iconUrl = await uploadIcon(values.icon.file);
      } else if (values.icon?.url) {
        iconUrl = values.icon.url;
      }

      await createProductFeature({
        name: values.name,
        icon: iconUrl,
      });

      toast.success("Product feature created successfully");
      form.reset();
      navigate("/product-features"); // Redirect to product features list
    } catch (error: any) {
      toast.error(
        error?.message || "Failed to create product feature. Please try again."
      );
    }
  });

  return (
    <RouteFocusModal>
      <KeyboundForm
        onSubmit={handleSubmit}
        className="flex flex-col overflow-hidden"
      >
        <RouteFocusModal.Header>
          <div className="flex items-center justify-end gap-x-2">
            <RouteFocusModal.Close asChild>
              <Button size="small" variant="secondary">
                Cancel
              </Button>
            </RouteFocusModal.Close>
            <Button size="small" variant="primary" type="submit">
              Create
            </Button>
          </div>
        </RouteFocusModal.Header>
        <RouteFocusModal.Body className="flex flex-col p-20 max-w-[720px] gap-4">
          <div className="flex w-full max-w-[720px] flex-col gap-y-8">
            <div>
              <Heading>Create Product Feature</Heading>
              <Text weight="regular" size="base">
                Create a new Product Feature to categorize your products
              </Text>
            </div>
          </div>
          <div>
            <Controller
              rules={{
                required: "Feature name is required",
              }}
              control={form.control}
              name="name"
              render={({ field }) => {
                return (
                  <div className="flex flex-col w-full gap-2">
                    <Label>Feature Name</Label>
                    <Input {...field} placeholder="Enter feature name" />
                    <ErrorMessage field={field.name} form={form} />
                  </div>
                );
              }}
            />
          </div>
          <div>
            <Controller
              control={form.control}
              name="icon"
              render={({ field }) => {
                return (
                  <div className="flex flex-col w-full gap-2">
                    <Label>Icon (Optional)</Label>
                    <ImageUpload
                      value={field.value}
                      onChange={field.onChange}
                      multiple={false}
                    />
                    <Text className="text-gray-500 text-sm">
                      Upload an icon image for this product feature
                    </Text>
                    <ErrorMessage field={field.name} form={form} />
                  </div>
                );
              }}
            />
          </div>
        </RouteFocusModal.Body>
      </KeyboundForm>
    </RouteFocusModal>
  );
}

export default CreateProductFeature;
