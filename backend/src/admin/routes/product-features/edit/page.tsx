import { Button, Heading, Input, Label, toast } from "@medusajs/ui";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { RouteDrawer } from "../../../components/common/modals/route-drawer";
import { KeyboundForm } from "../../../components/common/keybound-form";
import ErrorMessage from "../../../components/common/ErrorMessage";
import ImageUpload from "../../../../components/Form/ImageUpload";
import { z } from "zod";

const EditProductFeatureSchema = z.object({
  name: z.string().min(1, "Feature name is required"),
  icon: z.any().optional(),
});

type FormValues = z.infer<typeof EditProductFeatureSchema>;

const editProductFeature = async (data: {
  name: string;
  icon?: string;
  id: string;
}) => {
  try {
    const response = await fetch(`/admin/product-feature/${data.id}`, {
      method: "PUT",
      body: JSON.stringify(data),
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to update product feature");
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

const ProductFeatureEdit = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const form = useForm<FormValues>({
    defaultValues: {
      name: state?.name || "",
      icon: state?.icon ? { url: state.icon } : undefined,
    },
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      let iconUrl: string | undefined;

      if (data.icon?.file) {
        iconUrl = await uploadIcon(data.icon.file);
      } else if (data.icon?.url) {
        iconUrl = data.icon.url;
      }

      await editProductFeature({
        name: data.name,
        icon: iconUrl,
        id: state.id,
      });

      toast.success("Product feature updated successfully");
      // navigate(`/product-features`);
    } catch (error: any) {
      toast.error(
        error?.message || "Failed to update product feature. Please try again."
      );
    }
  });

  return (
    <RouteDrawer>
      <KeyboundForm
        onSubmit={handleSubmit}
        className="flex flex-col overflow-hidden flex-1"
      >
        <RouteDrawer.Header>
          <Heading>Edit Product Feature</Heading>
        </RouteDrawer.Header>
        <RouteDrawer.Body className="flex flex-1 flex-col gap-y-8 overflow-y-auto">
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
                  <ErrorMessage field={field.name} form={form} />
                </div>
              );
            }}
          />
        </RouteDrawer.Body>
        <RouteDrawer.Footer>
          <div className="flex items-center justify-end gap-x-2">
            <RouteDrawer.Close asChild>
              <Button size="small" variant="secondary">
                Cancel
              </Button>
            </RouteDrawer.Close>
            <Button size="small" type="submit">
              Save
            </Button>
          </div>
        </RouteDrawer.Footer>
      </KeyboundForm>
    </RouteDrawer>
  );
};

export default ProductFeatureEdit;
