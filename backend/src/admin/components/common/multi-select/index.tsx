import { useState, useEffect, useRef } from "react";
import { ControllerRenderProps, FieldValues } from "react-hook-form";
import { toast } from "@medusajs/ui";
import Combobox from "../combobox/combobox";

// Define the Feature type (adjust fields as needed)
export type Feature = {
  id: string;
  name: string;
};

type Props = {
  field: ControllerRenderProps<FieldValues, string>;
  onChange: (selectedIds: string[]) => void;
  value: string[]; // Array of selected feature IDs
  featureList: Feature[];
  defaultValue?: string[];
  onFeatureCreated?: (newFeature: Feature) => void;
};

const MultiSelectComponent = (props: Props) => {
  const [searchValue, setSearchValue] = useState("");
  const [isCreatingFeature, setIsCreatingFeature] = useState(false);
  const [localFeatureList, setLocalFeatureList] = useState<Feature[]>(
    props.featureList
  );
  const [selectedValues, setSelectedValues] = useState<string[]>(
    props.value || props.defaultValue || []
  );
  const [forceUpdate, setForceUpdate] = useState(0);
  const newlyCreatedFeatureRef = useRef<string | null>(null);

  useEffect(() => {
    setLocalFeatureList(props.featureList);
  }, [props.featureList]);

  useEffect(() => {
    setSelectedValues(props.value || props.defaultValue || []);
  }, [props.value, props.defaultValue]);

  useEffect(() => {
    if (newlyCreatedFeatureRef.current) {
      setSelectedValues((prev) => [...prev, newlyCreatedFeatureRef.current!]);
      newlyCreatedFeatureRef.current = null;
      setForceUpdate((prev) => prev + 1);
    }
  }, [localFeatureList]);

  const featureExists = localFeatureList.some(
    (feature) => feature.name.toLowerCase() === searchValue.toLowerCase()
  );

  // Options for Combobox
  const options = [
    ...(searchValue && !featureExists
      ? [
          {
            label: `Create feature "${searchValue}"`,
            value: `__create__${searchValue}`,
          },
        ]
      : []),
    ...localFeatureList.map((feature) => ({
      label: feature.name,
      value: feature.id,
    })),
  ];

  const handleCreateFeature = async (featureName: string) => {
    try {
      setIsCreatingFeature(true);
      const response = await fetch(`/admin/feature`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: featureName }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create feature");
      }

      const data = await response.json();
      toast.success("Feature created successfully");

      newlyCreatedFeatureRef.current = data.feature.id;
      setLocalFeatureList((prev) => [...prev, data.feature]);
      if (props.onFeatureCreated) {
        props.onFeatureCreated(data.feature);
      }
      // Update form with new selection
      props.onChange([...selectedValues, data.feature.id]);
      setSearchValue("");
    } catch (error: any) {
      toast.error(error.message || "Failed to create feature");
    } finally {
      setIsCreatingFeature(false);
    }
  };

  return (
    <Combobox
      key={forceUpdate}
      value={selectedValues}
      onChange={(value: string | string[]) => {
        if (typeof value === "string" && value.startsWith("__create__")) {
          const featureName = value.replace("__create__", "");
          handleCreateFeature(featureName);
        } else {
          // value is an array of selected IDs
          setSelectedValues(value as string[]);
          props.onChange(value as string[]);
        }
      }}
      options={options}
      placeholder="Select Features"
      searchValue={searchValue}
      onSearchValueChange={setSearchValue}
      disabled={isCreatingFeature}
      multiple // <-- Make sure your Combobox supports this prop
    />
  );
};

export default MultiSelectComponent;
