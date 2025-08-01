"use client"

import React, { useActionState, useEffect } from "react"
import { useFormState } from "react-dom"
import AccountInfo from "../account-info"
import { HttpTypes } from "@medusajs/types"
import { updateCustomer } from "@lib/data/customer"
import * as RPNInput from "react-phone-number-input"
import {
  CountrySelect,
  FlagComponent,
  PhoneInput,
} from "src/components/ui/phone-input"

type MyInformationProps = {
  customer: HttpTypes.StoreCustomer
}

const ProfileEmail: React.FC<MyInformationProps> = ({ customer }) => {
  const [successState, setSuccessState] = React.useState(false)
  const [phone, setPhone] = React.useState<string | undefined>(
    customer.phone ?? ""
  )

  const updateCustomerPhone = async (
    _currentState: Record<string, unknown>,
    formData: FormData
  ) => {
    const customer = {
      phone: formData.get("phone") as string,
    }

    try {
      await updateCustomer(customer)
      return { success: true, error: null }
    } catch (error: any) {
      return { success: false, error: error.toString() }
    }
  }

  const [state, formAction] = useActionState(updateCustomerPhone, {
    error: false,
    success: false,
  })

  const clearState = () => {
    setSuccessState(false)
  }

  useEffect(() => {
    setSuccessState(state.success)
  }, [state])

  return (
    <form action={formAction} className="w-full overflow-hidden">
      <AccountInfo
        label="Phone"
        currentInfo={`${customer.phone}`}
        isSuccess={successState}
        isError={!!state.error}
        errorMessage={state.error}
        clearState={clearState}
        data-testid="account-phone-editor"
      >
        <div className="grid grid-cols-1 gap-y-2">
          <RPNInput.default
            className="flex rounded-md shadow-xs"
            international
            flagComponent={FlagComponent}
            countrySelectComponent={CountrySelect}
            inputComponent={PhoneInput}
            placeholder="Enter phone number"
            value={phone}
            onChange={setPhone}
            name="phone"
            required
            data-testid="phone-input"
          />
          {/* Hidden input to submit value with form */}
          <input type="hidden" name="phone" value={phone ?? ""} />
        </div>
      </AccountInfo>
    </form>
  )
}

export default ProfileEmail
