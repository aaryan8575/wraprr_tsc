"use client"
import React, { useState } from "react"
import { Input } from "src/components/ui/input"
import { Button } from "src/components/ui/button"
import { ImageMedia } from "src/components/Media/ImageMedia"
import { Offersection as OfferSectionType } from "src/payload-types"
import RichText from "src/components/RichText"
import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"

const PayloadOfferSection = ({ offer }: OfferSectionType) => {
  const [emailInput, setEmailInput] = useState("")

  const handleSignup = () => {
    console.log("Email signup:", emailInput)
    setEmailInput("")
  }
  return (
    <section className="pb-0">
      <div className="grid lg:grid-cols-2 border border-black divide-x divide-black">
        {/* Left Content */}
        <div className="flex flex-col divide-y divide-black">
          <div className="flex-1 flex flex-col gap-2 items-center justify-center p-4">
            <RichText data={offer?.textdata as DefaultTypedEditorState} />
          </div>
          <div className="flex flex-col">
            <Input
              type="email"
              placeholder="ENTER YOUR EMAIL ADDRESS"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="rounded-none py-6 placeholder:text-center bg-white border-none"
            />
            <Button
              onClick={handleSignup}
              className="bg-black text-white rounded-none py-6"
            >
              {offer?.submitButtonText || "SIGN ME UP!"}
            </Button>
          </div>
        </div>

        {/* Right Image */}
        <ImageMedia
          resource={offer?.offerImage}
          fill
          imgClassName="object-cover"
          pictureClassName="relative aspect-video w-full"
        />
        {/* <div className="relative aspect-video w-full"> */}
        {/* <Image
        src={`${process.env.NEXT_PUBLIC_SERVER_URL}${offer?.offerImage?.url}`}
        alt="Eco-friendly packaging"
        fill
        className="object-cover"
      /> */}
        {/* </div> */}
      </div>
    </section>
  )
}

export default PayloadOfferSection
