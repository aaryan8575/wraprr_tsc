"use client"

import React, { createContext, useContext, useState, ReactNode } from "react"

type RegistrationData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
}

type OnboardingData = {
  registration: RegistrationData
  setRegistration: (data: RegistrationData) => void
}

const OnboardingContext = createContext<OnboardingData | undefined>(undefined)

export const useOnboarding = () => {
  const context = useContext(OnboardingContext)
  if (!context) {
    throw new Error("useOnboarding must be used within OnboardingProvider")
  }
  return context
}

export const OnboardingProvider = ({ children }: { children: ReactNode }) => {
  const [registration, setRegistration] = useState<RegistrationData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  })

  return (
    <OnboardingContext.Provider value={{ registration, setRegistration }}>
      {children}
    </OnboardingContext.Provider>
  )
}
