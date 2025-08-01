"use client"
import React, { useState } from "react"
import RichText from "src/components/RichText"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "src/components/ui/tabs"
import { TabBlock } from "src/payload-types"
import { cn } from "src/utilities/ui"
import DetailComponent from "./DetailComponent"

type Props = TabBlock

const TabBlockComponent: React.FC<Props> = (props) => {
  const { privacyPolicy, termscondition } = props
  const [tab, setTab] = useState("privacy-policy")

  return (
    <>
      <Tabs
        value={tab}
        onValueChange={setTab}
        className="p-4 flex flex-1 px-5 sm:px-container"
      >
        <TabsList className="w-full my-4">
          <TabsTrigger
            value="privacy-policy"
            className={cn(
              "border-b-2 text-heading5 sm:text-heading4 text-gray font-dm font-medium",
              tab === "privacy-policy" && "border-secondary text-secondary"
            )}
          >
            Privacy Policy
          </TabsTrigger>
          <TabsTrigger
            value="terms-condition"
            className={cn(
              "border-b-2 text-heading5 sm:text-heading4 text-gray font-dm font-medium",
              tab === "terms-condition" && "border-secondary text-secondary"
            )}
          >
            Terms & Condition
          </TabsTrigger>
        </TabsList>
        <TabsContent value="privacy-policy">
          <div>
            {privacyPolicy?.content && (
              <RichText data={privacyPolicy?.content} />
            )}
            <DetailComponent items={privacyPolicy?.policies} />
          </div>
        </TabsContent>
        <TabsContent value="terms-condition">
          <div>
            {termscondition?.content && (
              <RichText data={termscondition?.content} />
            )}
            <DetailComponent items={termscondition?.terms} />
          </div>
        </TabsContent>
      </Tabs>
    </>
  )
}

export default TabBlockComponent
