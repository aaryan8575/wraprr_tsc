"use client"
import { HttpTypes } from "@medusajs/types"
import Radio from "@modules/common/components/radio"
import React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import clsx from "clsx"
import TickIcon from "../../../../../public/icons/tick.svg"

type Option = {
  id: string
  label: string
  value: string
}

const FilterOptionItem = ({
  id,
  label,
  value,
  selectedValue,
  onSelect,
  showCheckmark = false,
}: {
  id: string
  label: string
  value: string
  selectedValue: string
  onSelect: (value: string) => void
  showCheckmark?: boolean
}) => {
  const isSelected = selectedValue === label

  return (
    <div
      key={id}
      className={clsx("cursor-pointer font-light text-black", {
        "text-secondary": isSelected,
      })}
      onClick={() => onSelect(label)}
    >
      <div
        className={clsx(
          "flex items-center pr-3 pl-1 py-1 max-md:border whitespace-nowrap overflow-hidden text-ellipsis md:text-wrap",
          {
            "border-secondary": isSelected,
          }
        )}
      >
        <span className="flex-shrink-0 flex justify-center items-center md:w-5">
          {showCheckmark ? (
            <span
              className={clsx(isSelected ? "visible text-secondary" : "hidden")}
            >
              <TickIcon />
            </span>
          ) : (
            <Radio checked={isSelected} />
          )}
        </span>
        <span className="ml-2">{label}</span>
      </div>
    </div>
  )
}

const FilterOptionList = ({
  title,
  options,
  selectedValue,
  onSelect,
  showCheckmark = false,
}: {
  title?: string
  options: Option[]
  selectedValue: string
  onSelect: (value: string) => void
  showCheckmark?: boolean
}) => (
  <div className="flex md:flex-col items-center md:items-start gap-2">
    {title && (
      <div className="text-md font-medium whitespace-nowrap overflow-hidden text-ellipsis md:text-wrap">
        {title}
      </div>
    )}
    {options.map((opt) => (
      <FilterOptionItem
        key={opt.id}
        id={opt.id}
        label={opt.label}
        value={opt.value}
        selectedValue={selectedValue}
        onSelect={onSelect}
        showCheckmark={showCheckmark}
      />
    ))}
  </div>
)

const FilterList = ({
  categories,
  types,
  brands,
}: {
  categories: HttpTypes.StoreProductCategory[]
  types?: any
  brands?: any
}) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const selectedCategory = searchParams.get("category") || ""
  const selectedProductType = searchParams.get("type") || ""
  const selectedIndustry = searchParams.get("industry") || ""

  const updateSearchParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set(key, value)
    router.push(`?${params.toString()}`)
  }

  return (
    <div className="md:py-6 max-md:pt-6 flex md:flex-col overflow-scroll no-scrollbar gap-4">
      {categories && categories.length > 0 && (
        <div className="flex gap-2 md:flex-col">
          <button
            className="px-4 md:px-9 max-md:border font-dm md:text-start"
            onClick={() => {
              const params = new URLSearchParams(searchParams.toString())
              params.delete("category")
              router.push(`?${params.toString()}`)
            }}
          >
            All
          </button>
          <FilterOptionList
            options={categories.map((cat) => ({
              id: cat.id,
              label: cat.name,
              value: cat.handle,
            }))}
            selectedValue={selectedCategory}
            onSelect={(val) => updateSearchParam("category", val)}
            showCheckmark
          />
        </div>
      )}
      {types && types.product_types && types.product_types.length > 0 && (
        <FilterOptionList
          title="Product Type"
          options={types.product_types.map((type: any) => ({
            id: type.id,
            label: type.value,
            value: type.value.toLowerCase(),
          }))}
          selectedValue={selectedProductType}
          onSelect={(val) => updateSearchParam("type", val)}
        />
      )}
      {brands && brands.brands && brands.brands.length > 0 && (
        <FilterOptionList
          title="Industry"
          options={brands.brands.map((brand: any) => ({
            id: brand.id,
            label: brand.name,
            value: brand.name.toLowerCase(),
          }))}
          selectedValue={selectedIndustry}
          onSelect={(val) => updateSearchParam("industry", val)}
        />
      )}
    </div>
  )
}

export default FilterList
