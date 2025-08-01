import { PencilSquare, Trash } from "@medusajs/icons";

import { useDeleteProductFeatureAction } from "../../../hooks/use-delete-product-feature-action";
import { ActionMenu } from "../../../components/common/action-menu";
import { useNavigate } from "react-router-dom";

interface ProductFeatureRowActionsProps {
  productFeature: {
    id: string;
    name: string;
    icon?: string;
  };
}

export const ProductFeatureRowActions = ({
  productFeature,
}: ProductFeatureRowActionsProps) => {
  const handleDelete = useDeleteProductFeatureAction(
    productFeature.id,
    productFeature.name
  );
  const navigate = useNavigate();

  const handleEdit = async () => {
    navigate(`/product-features/edit`, {
      state: productFeature,
    });
  };

  return (
    <ActionMenu
      groups={[
        {
          actions: [
            {
              label: "Edit",
              icon: <PencilSquare />,
              onClick: handleEdit,
            },
          ],
        },
        {
          actions: [
            {
              label: "Delete",
              icon: <Trash />,
              onClick: handleDelete,
            },
          ],
        },
      ]}
    />
  );
};
