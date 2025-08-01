"use client"
import React, { useEffect, useState } from "react"
import { useField, useFormFields, SelectField } from "@payloadcms/ui"

const BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL!
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY

const CustomCategoriesComponent = (props: any) => {
  const [options, setOptions] = useState<Record<string, any>[]>([])
  const pathPrefix = props.path?.split(".").slice(0, -1).join(".")

  const { value, setValue } = useField({
    path: props.path,
  })
  const [populateBy] = useFormFields(([fields]) => [
    fields[`${pathPrefix}.populateBy`]?.value,
  ])

  useEffect(() => {
    async function fetchOptions() {
      try {
        if (populateBy === "collection") {
          const fields = "id,name,handle"
          const res = await fetch(
            `${BACKEND_URL}/store/product-categories?fields=${encodeURIComponent(
              fields
            )}`,
            {
              method: "GET",
              headers: {
                "x-publishable-api-key": PUBLISHABLE_API_KEY!,
              },
            }
          )
          if (!res.ok) throw new Error("Failed to fetch collections")
          const data = await res.json()
          setOptions(
            data?.product_categories?.map((col: any) => ({
              label: col.title || col.handle || col.id,
              value: col.id,
            }))
          )
        } else if (populateBy === "selection") {
          const fields = "id,name,handle"
          const res = await fetch(
            `${BACKEND_URL}/store/product-categories?fields=${encodeURIComponent(
              fields
            )}`,
            {
              method: "GET",
              headers: {
                "x-publishable-api-key": PUBLISHABLE_API_KEY!,
              },
            }
          )
          if (!res.ok) throw new Error("Failed to fetch categories")
          const data = await res.json()
          setOptions(
            data?.product_categories?.map((col: any) => ({
              label: col.title || col.handle || col.id,
              value: col.id,
            }))
          )
        } else {
          setOptions([])
        }
      } catch (err) {
        setOptions([])
      }
    }
    fetchOptions()
  }, [populateBy])

  return (
    <div className="pb-4">
      <SelectField
        {...props}
        field={{
          ...props.field,
          options: options,
          hasMany: true,
        }}
      />
    </div>
  )
}

export default CustomCategoriesComponent
