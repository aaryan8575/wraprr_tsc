import { toast, usePrompt } from "@medusajs/ui";

const deleteProductFeature = async (productFeatureId: string) => {
  try {
    const response = await fetch(`/admin/product-feature/${productFeatureId}`, {
      method: "DELETE",
    });
    const res = response;
    return res;
  } catch (error) {
    throw error;
  }
};

const handleDeleteProductFeature = async (
  productFeatureId: string
): Promise<void> => {
  try {
    await deleteProductFeature(productFeatureId);
    toast.success("Product feature deleted successfully");
  } catch (error: any) {
    toast.error(
      error?.message || "Failed to delete product feature. Please try again."
    );
  }
};

export const useDeleteProductFeatureAction = (id: string, name: string) => {
  const prompt = usePrompt();

  const handleDelete = async () => {
    const result = await prompt({
      title: "Are you sure?",
      description: `You are about to delete the product feature ${name}. This action cannot be undone.`,
      confirmText: "Delete",
      cancelText: "Cancel",
    });

    if (!result) {
      return;
    }
    await handleDeleteProductFeature(id);
    window.location.reload();

    // navigate(0);
  };

  return handleDelete;
};
