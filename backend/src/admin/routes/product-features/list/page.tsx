import {
  createDataTableColumnHelper,
  useDataTable,
  DataTable,
} from "@medusajs/ui";
import { sdk } from "../../../lib/sdk";
import { useMemo, useState, useEffect } from "react";
import { ProductFeatureRowActions } from "./product-feature-row-actions";

export interface ProductFeature {
  [x: string]: any;
  id: string;
  name: string;
  icon?: string;
  created_at: string;
  updated_at: string;
}

const ProductFeatureList = () => {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProductFeatures = async () => {
      try {
        setIsLoading(true);
        const response = await sdk.client.fetch(`/admin/product-feature`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        setData(response);
      } catch (error) {
        console.error("Error fetching product features:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProductFeatures();
  }, []);

  const productFeatureData = useMemo(() => {
    return ((data as any)?.product_features as any[]) || [];
  }, [(data as any)?.product_features]);

  const columnHelper = createDataTableColumnHelper();

  const columns = [
    columnHelper.accessor("name", {
      header: "Name",
      enableSorting: true,
    }),
    columnHelper.accessor("icon", {
      header: "Icon",
      enableSorting: false,
      cell({ row }) {
        const icon = (row?.original as any)?.icon;
        return icon ? (
          <img
            src={icon}
            alt="Product feature icon"
            className="w-8 h-8 object-cover rounded"
          />
        ) : (
          <span className="text-gray-400">-</span>
        );
      },
    }),
    columnHelper.accessor("created_at", {
      header: "Created",
      enableSorting: true,
      cell({ row }) {
        const createdAt = new Date(
          (row?.original as any)?.created_at
        ).toDateString();
        return createdAt;
      },
    }),
    columnHelper.accessor("updated_at", {
      header: "Updated",
      enableSorting: true,
      cell({ row }) {
        const updatedAt = new Date(
          (row?.original as any)?.updated_at
        ).toDateString();
        return updatedAt;
      },
    }),
    columnHelper.accessor("actions", {
      header: "Actions",
      cell: ({ row }) => {
        return (
          <ProductFeatureRowActions
            productFeature={row.original as unknown as any}
          />
        );
      },
    }),
  ];

  const table = useDataTable({
    columns: columns as unknown as any,
    data: productFeatureData,
    rowCount: productFeatureData.length,
    isLoading,
    pagination: {
      onPaginationChange: () => {},
      state: {
        pageIndex: 0,
        pageSize: 50,
      },
    },
  });

  return (
    <DataTable instance={table}>
      <DataTable.Table
        emptyState={{
          empty: {
            heading: "No Product Features",
            description: "There are no product features to display.",
          },
        }}
      />
    </DataTable>
  );
};

export default ProductFeatureList;
