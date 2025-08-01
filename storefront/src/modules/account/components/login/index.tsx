import { useFormState } from "react-dom"

import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import Input from "@modules/common/components/input"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import { login } from "@lib/data/customer"
import { Button } from "@medusajs/ui"
import GoogleIcon from "../../../../../public/icons/google.svg"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div className=" w-full flex flex-col gap-4" data-testid="login-page">
      <div className="flex flex-col gap-4">
        <h1 className="font-caslon text-4xl font-normal">
          Welcome back to Wraprr
        </h1>
        <p className="font-dm text-gray">
          Sign in to access an enhanced shopping experience.
        </p>
      </div>
      <div className="py-4">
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
      <form className="w-full" action={formAction}>
        <div className="flex flex-col w-full gap-y-2">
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
          <Input
            label="Password"
            topLabel="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            data-testid="password-input"
          />
          <a
            className="self-end text-xs underline font-dm text-secondary cursor-pointer"
            onClick={() => setCurrentView(LOGIN_VIEW.FORGOT_PASSWORD)}
          >
            Forgot Password?
          </a>
        </div>
        <ErrorMessage error={message} data-testid="login-error-message" />
        <SubmitButton
          data-testid="sign-in-button"
          className="w-full mt-6 rounded-none text-sm font-dm"
        >
          Sign in
        </SubmitButton>
      </form>
      <span className="text-center text-sm font-dm mt-2">
        Not a member?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="underline text-apple text-sm font-dm"
          data-testid="register-button"
        >
          Join us.
        </button>
      </span>
    </div>
  )
}

export default Login
