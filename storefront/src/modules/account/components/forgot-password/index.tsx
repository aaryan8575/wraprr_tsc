"use client"

import { resetPassword } from "@lib/data/customer"
import { Button } from "@medusajs/ui"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import Input from "@modules/common/components/input"
import React from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const ForgotPassword = ({ setCurrentView }: Props) => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    console.log("submit")

    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    await resetPassword(formData)
    alert("check email to reset your password")
  }

  return (
    <div className="border border-black p-4 flex flex-col flex-1 px-6 lg:h-[calc(100vh-64px)] py-12">
      <h2 className="font-caslon font-normal">Forgot Password</h2>
      <p className="font-dm text-gray font-light text-sm pt-3">
        Enter Your email address and we’ll send you a link to change your
        password.
      </p>
      <form className="pt-10" onSubmit={handleSubmit}>
        <Input
          label="Email"
          topLabel="Email Address"
          name="email"
          type="email"
          title="Enter a valid email address."
          autoComplete="email"
          required
          data-testid="email-input"
        />
        <Button
          className="w-full mt-6 rounded-none text-sm font-dm"
          type="submit"
        >
          Submit
        </Button>
      </form>
      <div className="flex gap-1 items-center justify-center pt-3">
        <button
          className="self-end text-xs underline font-dm text-apple"
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
        >
          Sign in
        </button>
        <p className="text-xs font-dm text-gray"> &</p>
        <button
          className="self-end text-xs underline font-dm text-apple"
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
        >
          Sign up
        </button>
      </div>
    </div>
  )
}

export default ForgotPassword
