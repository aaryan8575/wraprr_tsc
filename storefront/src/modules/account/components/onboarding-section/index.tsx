import { loginCustomer, signup } from "@lib/data/customer"
import { Button } from "@medusajs/ui"
import React, { useState } from "react"
import { useFormState } from "react-dom"
import { useOnboarding } from "@lib/context/onboarding-context"
import Input from "@modules/common/components/input"
import { SignUpInfo } from "src/payload-types"
import RichText from "src/components/RichText"
import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"

type Props = {
  signUpInfo?: SignUpInfo
}

const OnboardingSection = ({ signUpInfo }: Props) => {
  const { registration } = useOnboarding()
  const [message, formAction] = useFormState(loginCustomer, null)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const selectedOptions = Object.values(answers).filter(Boolean).join(", ")

  return (
    <div className="border border-black p-4 flex flex-col flex-1 px-6 lg:h-[calc(100vh-64px)]">
      {/* <div className="flex flex-col gap-4 pt-14">
        <h1 className="font-caslon text-4xl font-normal">Welcome to Wraprr</h1>
        <p className="font-dm text-gray text-sm font-normal">
          You’re more than an email to us. Tell us a little bit about you so we
          can provide you the best experience at Wraprr.
        </p>
      </div> */}
      <RichText data={signUpInfo?.welcomeText as DefaultTypedEditorState} />
      <div className="flex flex-col py-6 gap-6">
        <div>
          <form className="w-full hidden" id="signUpForm" action={formAction}>
            <div className="flex flex-col w-full gap-y-2">
              <Input
                label="Email"
                topLabel="Email"
                name="email"
                required
                type="email"
                autoComplete="email"
                data-testid="email-input"
                defaultValue={registration.email}
              />
              <Input
                label="Password"
                topLabel="Password"
                name="password"
                required
                type="password"
                autoComplete="new-password"
                data-testid="password-input"
                defaultValue={registration.password}
              />
              <input
                type="hidden"
                name="additional_info"
                value={Object.values(answers).filter(Boolean).join(", ")}
              />
              {/* <Input
                label="Purpose"
                name="purpose"
                defaultValue={purpose as string}
              />
              <Input
                label="Business Sector"
                name="business_sector"
                defaultValue={sector as string}
              />
              <Input
                label="Company Size"
                name="company_size"
                defaultValue={companySize as string}
              /> */}
            </div>
          </form>
          <div className="flex flex-col gap-4">
            {signUpInfo &&
              signUpInfo?.additionalInfo?.map((info) => (
                <div key={info.id} className="flex flex-col gap-4">
                  <p className="font-dm text-sm">{info.question}</p>
                  <div className="flex flex-wrap gap-4">
                    {info?.options &&
                      info?.options?.length > 0 &&
                      info?.options?.map((option) => (
                        <button
                          type="button"
                          key={option.option}
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [info?.id]: option.option ?? "",
                            }))
                          }
                          className={`border rounded-lg p-2 px-4 font-dm text-sm transition
                            ${
                              answers[info.id] === option.option
                                ? "border-secondary"
                                : "border-gray-300 bg-white"
                            }
            `}
                        >
                          {option.option}
                        </button>
                      ))}
                  </div>
                </div>
              ))}
          </div>

          <Button
            className="w-full rounded-none my-4 mt-10"
            // disabled={!purpose || !sector}
            disabled={
              !signUpInfo?.additionalInfo?.every((info) => answers[info.id])
            }
            type="submit"
            form="signUpForm"
          >
            Let&apos;s Go!
          </Button>
        </div>
      </div>
    </div>
  )
}

export default OnboardingSection
