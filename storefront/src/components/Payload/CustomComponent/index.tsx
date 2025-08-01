"use client"
import React, { useEffect, useState } from "react"
import { useField, useFormFields, SelectField } from "@payloadcms/ui"

const BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL!
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY

const CustomComponent = (props: any) => {
  const [options, setOptions] = useState<Record<string, any>[]>([])
  const pathPrefix = props.path?.split(".").slice(0, -1).join(".")

  const { value, setValue } = useField({
    path: props.path,
  })
  const [relationTo, populateBy] = useFormFields(([fields]) => [
    fields[`${pathPrefix}.relationTo`]?.value,
    fields[`${pathPrefix}.populateBy`]?.value,
  ])
  const relationToField = useField({ path: `${pathPrefix}.relationTo` })

  useEffect(() => {
    async function fetchOptions() {
      try {
        if (relationTo === "collection") {
          const fields = "id,title,handle"
          const res = await fetch(
            `${BACKEND_URL}/store/collections?fields=${encodeURIComponent(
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
            data?.collections?.map((col: any) => ({
              label: col.title || col.handle || col.id,
              value: col.id,
            }))
          )
        } else if (relationTo === "categories") {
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
              label: col.name || col.handle || col.id,
              value: col.id,
            }))
          )
        } else if (populateBy === "selection") {
          const fields = "id,title,handle"
          const res = await fetch(
            `${BACKEND_URL}/store/products?fields=${encodeURIComponent(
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
            data?.products?.map((col: any) => ({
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
  }, [relationTo, populateBy])

  useEffect(() => {
    setValue([])
    if (relationToField?.setValue) {
      if (populateBy === "collection") {
        relationToField.setValue("collection")
      } else if (populateBy === "selection") {
        relationToField.setValue(null)
      }
    }
  }, [populateBy])

  return (
    <div>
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

export default CustomComponent
