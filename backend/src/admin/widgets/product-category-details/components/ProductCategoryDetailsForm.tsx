import { FieldValues, useForm } from "react-hook-form";
import { AdminProductCategory } from "@medusajs/framework/types";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { aspectRatioOptions } from "../constants.js";
import DynamicForm from "../../../../components/Form/DynamicForm/index.js";
import { toast } from "@medusajs/ui";
import { sdk } from "../../../lib/sdk.js";

const formSchema = {
  thumbnail: {
    label: "Category Thumbnail",
    fieldType: "image-upload",
    props: {
      placeholder: "Upload a thumbnail image (up to 10MB)",
      multiple: false, // Ensure only one file is allowed
      filetypes: ["image/jpeg", "image/png", "image/webp"], // Supported types
    },
    validation: {},
  },
  media: {
    label: "Category Media",
    fieldType: "image-upload",
    props: {
      placeholder: "Upload a media image (up to 10MB)",
      multiple: true, // Ensure only one file is allowed
      filetypes: ["image/jpeg", "image/png", "image/webp"], // Supported types
    },
    validation: {},
  },
  // product_aspect_ratio: {
  //   label: "Product aspect-ratio",
  //   fieldType: "select",
  //   props: {
  //     placeholder: "Select aspect ratio",
  //     options: aspectRatioOptions,
  //   },
  //   validation: {},
  // },
  // product_bg_color: {
  //   label: "Product Background Color",
  //   fieldType: "color-picker",
  //   validation: {},
  // },
  // variant_as_product: {
  //   label: "Variant Show As Product",
  //   fieldType: "toggle",
  //   validation: {},
  // },
};

type ExtendedProductCategory = AdminProductCategory & {
  category_details?: {
    id: string;
    thumbnail?: string | null;
    media?: string[] | null;
    product_aspect_ratio: string;
    product_bg_color: string;
    variant_as_product: boolean;
  };
};

const getProductCategoryDetails = async (id: string) => {
  const response = await fetch(
    `/admin/product-category-details/category/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  const responseData = await response.json();
  return responseData;
};

const ProductCategoryDetailsForm = ({
  category,
}: {
  category: AdminProductCategory;
}) => {
  const [data, setData] = useState<ExtendedProductCategory | null>(null);

  // const navigate = useNavigate();

  const form = useForm<FieldValues>({
    defaultValues: {
      thumbnail: data?.category_details?.thumbnail
        ? {
            id: data?.category_details?.thumbnail,
            url: data?.category_details?.thumbnail,
          }
        : null,
      media:
        data?.category_details?.media?.map((item) => ({
          id: item,
          url: item,
        })) ?? null,
      product_aspect_ratio: data?.category_details?.product_aspect_ratio || "",
      product_bg_color: data?.category_details?.product_bg_color || "",
      variant_as_product: data?.category_details?.variant_as_product || false,
    },
  });

  const resetFormData = () => {
    form.reset({
      variant_as_product: data?.category_details?.variant_as_product || false,
      product_aspect_ratio: data?.category_details?.product_aspect_ratio,
      product_bg_color: data?.category_details?.product_bg_color || "",
      thumbnail: data?.category_details?.thumbnail
        ? {
            id: data?.category_details?.thumbnail,
            url: data?.category_details?.thumbnail,
          }
        : null,
      media:
        data?.category_details?.media?.map((item, index) => ({
          id: `${item}-${index}`,
          url: item,
        })) ?? null,
    });
  };

  const onSubmit = async (body: FieldValues) => {
    console.log(body);

    try {
      const formData = new FormData();

      const oldMedia =
        body?.media?.reduce((acc: string[], x: any) => {
          if (!x.file && x.url) {
            acc.push(x.url);
          }
          return acc;
        }, []) ?? null;

      const newMedia =
        body?.media?.reduce((acc: File[], x: any) => {
          if (x.file) {
            acc.push(x.file);
          }
          return acc;
        }, []) ?? null;

      if (body?.variant_as_product) {
        formData.append("variant_as_product", String(body?.variant_as_product));
      }

      if (body?.product_aspect_ratio && body?.product_aspect_ratio !== "") {
        formData.append("product_aspect_ratio", body?.product_aspect_ratio);
      }

      if (body?.product_bg_color && body?.product_bg_color !== "") {
        formData.append("product_bg_color", body?.product_bg_color);
      }

      if (body?.thumbnail?.file) {
        formData.append(
          "thumbnail",
          body?.thumbnail?.file,
          body?.thumbnail?.file.name
        );
      }

      if (body?.thumbnail?.url) {
        formData.append("old_thumbnail", body?.thumbnail?.url);
      }

      if (oldMedia && oldMedia?.length > 0) {
        oldMedia?.forEach((item: string) => {
          formData.append("old_media[]", item);
        });
      }

      if (newMedia && newMedia?.length > 0) {
        newMedia?.forEach((media: File) => {
          formData.append("media", media, media.name);
        });
      }

      if (!data?.id) {
        toast.error("Category id not found");
        return;
      }

      await sdk.client.fetch<{
        category: AdminProductCategory;
      }>(`/admin/product-category-details/category/${category?.id}`, {
        method: "POST",
        headers: {
          "content-type": null,
        },
        body: formData,
      });

      toast.success("Product Category details updated");
    } catch (error) {
      // notify.error("Error", error);
      console.error("error occured while submitting data", { error });
      toast.error("Error while submitting data");
    }
  };

  useEffect(() => {
    resetFormData();
  }, [data, form]);

  useEffect(() => {
    getProductCategoryDetails(category?.id)
      .then((data) => {
        console.log({ dataaaaaaaaa: data });

        setData(data.category);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <DynamicForm
        form={form as any}
        onSubmit={onSubmit}
        isPending={form.formState.isSubmitting}
        onReset={resetFormData}
        schema={formSchema}
      />
    </>
  );
};

export default ProductCategoryDetailsForm;
