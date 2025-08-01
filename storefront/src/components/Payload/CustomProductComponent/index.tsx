"use client"
import React, { useEffect, useState } from "react"
import { useFormFields, SelectField } from "@payloadcms/ui"

const BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL!
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY

const CustomProductComponent = (props: any) => {
  const [options, setOptions] = useState<Record<string, any>[]>([])
  const pathPrefix = props.path?.split(".").slice(0, -1).join(".")

  const [populateBy] = useFormFields(([fields]) => [
    fields[`${pathPrefix}.populateBy`]?.value,
  ])

  useEffect(() => {
    async function fetchOptions() {
      try {
        const fields = "id,title,handle"
        const res = await fetch(
          `${BACKEND_URL}/store/products?fields=${encodeURIComponent(fields)}`,
          {
            method: "GET",
            headers: {
              "x-publishable-api-key": PUBLISHABLE_API_KEY!,
            },
          }
        )

        if (!res.ok) throw new Error("Failed to fetch products")
        const data = await res.json()
        console.log("data", data)

        setOptions(
          data?.products?.map((product: any) => ({
            label: product.title || product.handle || product.id,
            value: product.handle,
          }))
        )
      } catch (err) {
        console.error("Error fetching products", err)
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
          hasMany: false,
          unique: true,
        }}
      />
    </div>
  )
}

export default CustomProductComponent
