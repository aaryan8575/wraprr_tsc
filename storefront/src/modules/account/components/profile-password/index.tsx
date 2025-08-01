"use client"

import React, { useActionState, useEffect, useState } from "react"

import Input from "@modules/common/components/input"

import AccountInfo from "../account-info"
import { useFormState } from "react-dom"
import { HttpTypes } from "@medusajs/types"
import { changePassword } from "@lib/data/customer"

type MyInformationProps = {
  customer: HttpTypes.StoreCustomer
}

const ProfileName: React.FC<MyInformationProps> = ({ customer }) => {
  const [successState, setSuccessState] = React.useState(false)
  const [error, setError] = useState<string | undefined>()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    if (formData.get("old_password") === formData.get("new_password")) {
      setError("Current and New Password can not be same.")
      return
    }

    if (formData.get("new_password") === formData.get("confirm_password")) {
      const res = await changePassword({
        email: customer.email,
        formData,
      })
      if (res?.message == true) {
        setSuccessState(res.message)
        setError(undefined)
      } else {
        setError("Invalid current password.")
      }
      console.log({ res })
    } else {
      setError("New and Confirm Password does not match.")
      // alert("password does not match")
    }
  }
  // TODO: Add support for password updates
  // const [state, formAction] = useActionState((() => {}) as any, {
  //   customer,
  //   success: false,
  //   error: null,
  // })

  const clearState = () => {
    setSuccessState(false)
  }

  // useEffect(() => {
  //   setSuccessState(state.success)
  // }, [state])

  return (
    <form
      onSubmit={handleSubmit}
      onReset={() => clearState()}
      className="w-full overflow-hidden"
    >
      <AccountInfo
        label="Password"
        currentInfo={
          <span className="text-sm text-gray-400 font-dm">
            The password is not shown for security reasons
          </span>
        }
        isSuccess={successState}
        isError={!!error}
        errorMessage={error ?? undefined}
        clearState={clearState}
        data-testid="account-password-editor"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Input
            label="Old password"
            name="old_password"
            placeholder="Old password*"
            required
            type="password"
            data-testid="old-password-input"
          />
          <Input
            label="New password"
            placeholder="New password*"
            type="password"
            name="new_password"
            required
            data-testid="new-password-input"
          />
          <Input
            label="Confirm password"
            placeholder="Confirm password*"
            type="password"
            name="confirm_password"
            required
            data-testid="confirm-password-input"
          />
        </div>
      </AccountInfo>
    </form>
  )
}

export default ProfileName
