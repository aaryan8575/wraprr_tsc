"use client"

import { Button } from "@medusajs/ui"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import Input from "@modules/common/components/input"
import Image from "next/image"
import React, { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { forgotPassword } from "@lib/data/customer"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const ResetPassword = ({ setCurrentView }: Props) => {
  const [password, setPassword] = useState("")
  const router = useRouter()

  const searchParams = useMemo(() => {
    if (typeof window === "undefined") {
      return
    }

    return new URLSearchParams(window.location.search)
  }, [])

  const token = useMemo(() => {
    return searchParams?.get("token")
  }, [searchParams])

  const email = useMemo(() => {
    return searchParams?.get("email")
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!token || !email) {
      return
    }
    if (!password) {
      alert("Password is required")
      return
    }

    await forgotPassword(token, email, password)

    router.push("/account")
  }

  return (
    <section className="w-full flex justify-center gap-10">
      <div className="border border-black p-4 flex flex-col flex-1 px-6 lg:h-[calc(100vh-64px)] py-12">
        <h2 className="font-caslon font-normal">Forgot Password</h2>
        <p className="font-dm text-gray font-light text-sm pt-3">
          Enter Your email address and we’ll send you a link to change your
          password.
        </p>
        <form className="pt-10 flex flex-col gap-4" onSubmit={handleSubmit}>
          <Input
            label="New Password"
            topLabel="New Password"
            name="newPassword"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Input
            label="Confirm Password"
            topLabel="Confirm Password"
            name="confirmPassword"
            type="password"
            required
          />
          <Button
            className="w-full mt-6 rounded-none text-sm font-dm"
            type="submit"
          >
            Reset Password
          </Button>
        </form>
        <div className="flex gap-1 items-center justify-center pt-3">
          <button
            className="self-end text-xs font-dm text-gray"
            onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          >
            Go back to <span className="underline text-apple"> Sign in</span>
          </button>
        </div>
      </div>
      <Image
        src="/images/loginImage.png"
        alt="login_image"
        height={300}
        width={300}
        className="h-80 hidden lg:flex lg:flex-1 lg:h-[calc(100vh-64px)]"
      />
    </section>
  )
}

export default ResetPassword
