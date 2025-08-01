"use client"

import { useFormState } from "react-dom"

import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { registerCustomer, signup } from "@lib/data/customer"
import { Button } from "@medusajs/ui"
import GoogleIcon from "../../../../../public/icons/google.svg"
import { Checkbox } from "src/components/ui/checkbox"
import { useOnboarding } from "@lib/context/onboarding-context"
import * as RPNInput from "react-phone-number-input"
import {
  FlagComponent,
  PhoneInput,
  CountrySelect,
} from "src/components/ui/phone-input"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message] = useActionState(signup, null)
  const { setRegistration } = useOnboarding()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    setRegistration({
      firstName: data.first_name as string,
      lastName: data.last_name as string,
      email: data.email as string,
      phone: data.phone as string,
      password: data.password as string,
    })

    const cust = await registerCustomer(null, formData)

    if (cust.id) {
      setCurrentView(LOGIN_VIEW.INFORMATION)
    } else {
      alert(cust)
    }
  }

  return (
    <div className="w-full flex flex-col gap-4" data-testid="register-page">
      <div className="flex flex-col gap-4">
        <h1 className="font-caslon text-4xl font-normal">Welcome to Wraprr</h1>
        <p className="font-dm text-gray">
          Create your Wraprr Member profile, and get access to an enhanced
          shopping experience.
        </p>
      </div>
      <div className="">
        <Button
          variant="secondary"
          className="w-full font-dm text-sm flex gap-3 rounded-none"
        >
          <GoogleIcon />
          Login with Google
        </Button>
        <div className="flex items-center pt-4">
          <span className="w-full h-0.5 bg-grey-30" />
          <span className="px-4 text-gray font-dm">or</span>
          <span className="w-full h-0.5 bg-grey-30" />
        </div>
      </div>
      {/* <form className="w-full flex flex-col" action={formAction}> */}
      <form
        className="w-full flex flex-col"
        onSubmit={handleSubmit}
        id="signUpForm"
      >
        <div className="flex flex-col w-full gap-y-2">
          <div className="flex gap-4 max-sm:flex-col">
            <Input
              label="First name"
              topLabel="First name"
              name="first_name"
              required
              autoComplete="given-name"
              data-testid="first-name-input"
            />
            <Input
              label="Last name"
              topLabel="Last name"
              name="last_name"
              required
              autoComplete="family-name"
              data-testid="last-name-input"
            />
          </div>
          <Input
            label="Email"
            topLabel="Email"
            name="email"
            required
            type="email"
            autoComplete="email"
            data-testid="email-input"
          />
          <div className="flex flex-col w-full">
            <div className="mb-1">
              <label className="mb-2 text-gray">Phone</label>
            </div>
            <RPNInput.default
              className="flex rounded-md shadow-xs"
              international
              flagComponent={FlagComponent}
              countrySelectComponent={CountrySelect}
              inputComponent={PhoneInput}
              placeholder="Enter phone number"
              name="phone"
              autoComplete="tel"
              data-testid="phone-input"
              onChange={() => {}}
            />
          </div>
          <Input
            label="Password"
            topLabel="Password"
            name="password"
            required
            type="password"
            autoComplete="new-password"
            data-testid="password-input"
          />
        </div>
        <ErrorMessage error={message} data-testid="register-error" />
        <span className="text-sm font-dm text-gray mt-6">
          By creating an account, you agree to Medusa Store&apos;s{" "}
          <LocalizedClientLink
            href="/content/privacy-policy"
            className="underline"
          >
            Privacy Policy
          </LocalizedClientLink>{" "}
          and{" "}
          <LocalizedClientLink
            href="/content/terms-of-use"
            className="underline"
          >
            Terms of Use.
          </LocalizedClientLink>
        </span>
        <Button
          type="submit"
          className="w-full mt-6 rounded-none text-sm font-dm"
          data-testid="register-button"
        >
          Create an Account
        </Button>
      </form>
      <span className="text-center text-sm font-dm">
        Already a member?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="underline text-apple text-sm font-dm"
        >
          Sign in.
        </button>
      </span>
    </div>
  )
}

export default Register
