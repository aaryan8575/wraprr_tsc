"use server"

import { sdk } from "@lib/config"
import medusaError from "@lib/util/medusa-error"
import { HttpTypes } from "@medusajs/types"
import { revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import { cache } from "react"
import { getAuthHeaders, removeAuthToken, setAuthToken } from "./cookies"
import { DEFAULT_REGION } from "@lib/util/constant"

export const getCustomer = cache(async function () {
  return await sdk.store.customer
    .retrieve({}, { next: { tags: ["customer"] }, ...getAuthHeaders() })
    .then(({ customer }) => customer)
    .catch(() => null)
})

export const updateCustomer = cache(async function (
  body: HttpTypes.StoreUpdateCustomer
) {
  const updateRes = await sdk.store.customer
    .update(body, {}, getAuthHeaders())
    .then(({ customer }) => customer)
    .catch(medusaError)

  revalidateTag("customer")
  return updateRes
})

export async function signup(_currentState: unknown, formData: FormData) {
  const password = formData.get("password") as string
  const customerForm = {
    email: formData.get("email") as string,
    first_name: formData.get("first_name") as string,
    last_name: formData.get("last_name") as string,
    phone: formData.get("phone") as string,
  }

  const data = {
    additional_info: formData.get("additional_info") as string,
    // purpose: formData.get("purpose") as string,
    // business_sector: formData.get("business_sector") as string,
    // company_size: formData.get("company_size") as string,
  }

  try {
    const token = await sdk.auth.register("customer", "emailpass", {
      email: customerForm.email,
      password: password,
    })

    const customHeaders = { authorization: `Bearer ${token}` }

    const { customer: createdCustomer } = await sdk.store.customer.create(
      customerForm,
      {},
      customHeaders
    )

    const loginToken = await sdk.auth.login("customer", "emailpass", {
      email: customerForm.email,
      password,
    })

    setAuthToken(
      typeof loginToken === "string" ? loginToken : loginToken.location
    )
    revalidateTag("customer")
    // updateCustomer({ metadata: data })
    return createdCustomer
  } catch (error: any) {
    console.log("error", error)

    return error.toString()
  }
}

export async function registerCustomer(
  _currentState: unknown,
  formData: FormData
) {
  const password = formData.get("password") as string
  const customerForm = {
    email: formData.get("email") as string,
    first_name: formData.get("first_name") as string,
    last_name: formData.get("last_name") as string,
    phone: formData.get("phone") as string,
  }

  const data = {
    additional_info: formData.get("additional_info") as string,
    // purpose: formData.get("purpose") as string,
    // business_sector: formData.get("business_sector") as string,
    // company_size: formData.get("company_size") as string,
  }

  try {
    const token = await sdk.auth.register("customer", "emailpass", {
      email: customerForm.email,
      password: password,
    })

    const customHeaders = { authorization: `Bearer ${token}` }

    const { customer: createdCustomer } = await sdk.store.customer.create(
      customerForm,
      {},
      customHeaders
    )

    return createdCustomer
  } catch (error: any) {
    console.log("error", error)

    return error.toString()
  }
}

export async function loginCustomer(
  _currentState: unknown,
  formData: FormData
) {
  const password = formData.get("password") as string
  const customerForm = {
    email: formData.get("email") as string,
  }

  const data = {
    additional_info: formData.get("additional_info") as string,
  }

  try {
    const loginToken = await sdk.auth.login("customer", "emailpass", {
      email: customerForm.email,
      password,
    })

    setAuthToken(
      typeof loginToken === "string" ? loginToken : loginToken.location
    )
    revalidateTag("customer")
    updateCustomer({ metadata: data })
  } catch (error: any) {
    console.log("error", error)

    return error.toString()
  }
}

export async function login(_currentState: unknown, formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  try {
    await sdk.auth
      .login("customer", "emailpass", { email, password })
      .then((token) => {
        setAuthToken(typeof token === "string" ? token : token.location)
        revalidateTag("customer")
      })
  } catch (error: any) {
    return error.toString()
  }
}

export async function resetPassword(formData: FormData) {
  const email = formData.get("email") as string
  console.log("email", email)

  try {
    await sdk.auth
      .resetPassword("customer", "emailpass", { identifier: email })
      .then((token) => {})
  } catch (error: any) {
    return error.toString()
  }
}

export async function forgotPassword(
  token: string,
  email: string,
  password: string
) {
  console.log("email", email)

  try {
    await sdk.auth
      .updateProvider(
        "customer",
        "emailpass",
        {
          email,
          password,
        },
        token
      )
      .then(() => {})
  } catch (error: any) {
    return error.toString()
  }
}

export async function changePassword({
  email,
  formData,
}: {
  email: string
  formData: FormData
}) {
  const password = formData.get("old_password")
  const newPassword = formData.get("new_password")
  try {
    const response = await sdk.client.fetch("/store/change-customer-password", {
      method: "POST",
      body: {
        email,
        password,
        newPassword,
      },
      headers: {
        "x-publishable-api-key":
          process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY!!,
        "Content-Type": "application/json",
      },
    })
    return response
  } catch (error) {
    console.log({ error })

    return error
  }
}

export async function signout() {
  await sdk.auth.logout()
  removeAuthToken()
  revalidateTag("auth")
  revalidateTag("customer")
  redirect(`/`)
}

export const addCustomerAddress = async (
  _currentState: Record<string, unknown>,
  formData: FormData
): Promise<any> => {
  const isDefaultBilling = (_currentState.isDefaultBilling as boolean) || false
  const isDefaultShipping =
    (_currentState.isDefaultShipping as boolean) || false

  const address = {
    first_name: formData.get("first_name") as string,
    last_name: formData.get("last_name") as string,
    company: (formData.get("company") || "") as string,
    address_1: formData.get("address_1") as string,
    address_2: (formData.get("address_2") || "") as string,
    city: formData.get("city") as string,
    postal_code: formData.get("postal_code") as string,
    province: formData.get("province") as string,
    country_code: (formData.get("country_code") || DEFAULT_REGION) as string,
    phone: (formData.get("phone") || "") as string,
    is_default_billing: isDefaultBilling,
    is_default_shipping: isDefaultShipping,
  }

  return sdk.store.customer
    .createAddress(address, {}, getAuthHeaders())
    .then(({ customer }) => {
      revalidateTag("customer")
      return { success: true, error: null }
    })
    .catch((err) => {
      return { success: false, error: err.toString() }
    })
}

export const deleteCustomerAddress = async (
  addressId: string
): Promise<void> => {
  await sdk.store.customer
    .deleteAddress(addressId, getAuthHeaders())
    .then(() => {
      revalidateTag("customer")
      return { success: true, error: null }
    })
    .catch((err) => {
      return { success: false, error: err.toString() }
    })
}

export const updateCustomerAddress = async (
  currentState: Record<string, unknown>,
  formData: FormData
): Promise<any> => {
  const addressId =
    (currentState.addressId as string) || (formData.get("addressId") as string)

  if (!addressId) {
    return { success: false, error: "Address ID is required" }
  }

  const address = {
    first_name: formData.get("first_name") as string,
    last_name: formData.get("last_name") as string,
    company: (formData.get("company") || "") as string,
    address_1: formData.get("address_1") as string,
    address_2: (formData.get("address_2") || "") as string,
    city: formData.get("city") as string,
    postal_code: formData.get("postal_code") as string,
    province: formData.get("province") as string,
    country_code: (formData.get("country_code") || DEFAULT_REGION) as string,
    phone: (formData.get("phone") || "") as string,
  }

  return sdk.store.customer
    .updateAddress(addressId, address, {}, getAuthHeaders())
    .then((customer) => {
      revalidateTag("customer")
      return { success: true, error: null }
    })
    .catch((err) => {
      return { success: false, error: err.toString() }
    })
}
