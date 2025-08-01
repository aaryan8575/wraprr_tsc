import { Metadata } from "next"

import LoginTemplate from "@modules/account/templates/login-template"
import { OnboardingProvider } from "@lib/context/onboarding-context"
import getSignUpInfo from "@lib/payload/getSignUpInfo"

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Medusa Store account.",
}

export default async function Login() {
  const signUpInfo = await getSignUpInfo()

  return (
    <OnboardingProvider>
      <LoginTemplate signUpInfo={signUpInfo} />
    </OnboardingProvider>
  )
}
