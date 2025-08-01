"use client"

import { useState } from "react"

import Register from "@modules/account/components/register"
import Login from "@modules/account/components/login"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "src/components/ui/tabs"
import Image from "next/image"
import { cn } from "src/utilities/ui"
import OnboardingSection from "../components/onboarding-section"
import ForgotPassword from "../components/forgot-password"
import { SignUpInfo } from "src/payload-types"
import { ImageMedia } from "src/components/Media/ImageMedia"

export enum LOGIN_VIEW {
  SIGN_IN = "sign-in",
  REGISTER = "register",
  INFORMATION = "information",
  FORGOT_PASSWORD = "forgot-password",
  RESET_PASSWORD = "reset-password",
}

const LoginTemplate = ({ signUpInfo }: { signUpInfo?: SignUpInfo }) => {
  const [currentView, setCurrentView] = useState("sign-in")

  let content
  switch (currentView) {
    case "information":
      content = <OnboardingSection signUpInfo={signUpInfo} />
      break
    case "forgot-password":
      content = <ForgotPassword setCurrentView={setCurrentView} />
      break
    default:
      content = (
        <Tabs
          value={currentView}
          onValueChange={setCurrentView}
          className="border border-black p-4 flex flex-1 px-6"
        >
          <TabsList className="w-full my-4">
            <TabsTrigger
              value="sign-in"
              className={cn("border-b text-sm text-gray font-dm font-medium", {
                "border-secondary": currentView === "sign-in",
              })}
            >
              Sign in
            </TabsTrigger>
            <TabsTrigger
              value="register"
              className={cn("border-b text-sm text-gray font-dm font-medium", {
                "border-secondary": currentView === "register",
              })}
            >
              Sign Up
            </TabsTrigger>
          </TabsList>
          <div className="mt-2">
            <TabsContent value="sign-in">
              <Login setCurrentView={setCurrentView} />
            </TabsContent>
            <TabsContent value="register">
              <Register setCurrentView={setCurrentView} />
            </TabsContent>
          </div>
        </Tabs>
      )
  }

  return (
    <div className="w-full grid lg:grid-cols-2 gap-10">
      <div>{content}</div>
      <div className="relative">
        {signUpInfo?.welcome_image ? (
          <ImageMedia
            resource={signUpInfo?.welcome_image}
            fill
            imgClassName=" hidden lg:flex lg:flex-1"
          />
        ) : (
          <Image
            src="/images/loginImage.png"
            alt="login_image"
            fill
            className=" hidden lg:flex lg:flex-1"
          />
        )}
      </div>
    </div>
  )
}

export default LoginTemplate
