import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"
import { Archive, Package, Palette, Truck } from "lucide-react"
import Image from "next/image"
import React from "react"
import { ImageMedia } from "src/components/Media/ImageMedia"
import RichText from "src/components/RichText"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "src/components/ui/tabs"
import { Media } from "src/payload-types"

type Props = {
  richText: any
  tabs:
    | {
        tabTitle: string
        tabIcon?: (number | null) | Media
        tabData?:
          | {
              tabContent: {
                root: {
                  type: string
                  children: {
                    type: string
                    version: number
                    [k: string]: unknown
                  }[]
                  direction: ("ltr" | "rtl") | null
                  format:
                    | "left"
                    | "start"
                    | "center"
                    | "right"
                    | "end"
                    | "justify"
                    | ""
                  indent: number
                  version: number
                }
                [k: string]: unknown
              }
              contentImage?: (number | null) | Media
              id?: string | null
            }[]
          | null
        id?: string | null
      }[]
    | null
    | undefined
}

const HowItWorksSection = ({ richText, tabs }: Props) => {
  return (
    <section className="space-y-8">
      {/* <h2 className="text-heading1 font-caslon font-medium text-center">
        How It Works
      </h2> */}
      <RichText data={richText as DefaultTypedEditorState} />

      <Tabs defaultValue={tabs?.[0]?.tabTitle} className="w-full gap-4">
        {/* <div className="flex flex-wrap justify-center items-center"> */}
        <TabsList className="grid grid-cols-2 md:grid-cols-4 rounded-none mx-auto bg-black p-[1px] gap-[1px]">
          {tabs &&
            tabs.length > 0 &&
            tabs.map((tab) => {
              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.tabTitle}
                  className="flex border-none h-0 items-center gap-1 sm:gap-2 px-4 sm:px-6 py-5 rounded-none data-[state=active]:bg-black data-[state=active]:text-white text-black bg-white hover:bg-gray-50"
                >
                  {tab.tabIcon && <ImageMedia resource={tab.tabIcon} />}
                  <span className="font-dm uppercase text-caption">
                    {tab.tabTitle}
                  </span>
                </TabsTrigger>
              )
            })}
        </TabsList>
        {/* </div> */}
        {tabs &&
          tabs.length > 0 &&
          tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.tabTitle}>
              <div className="grid grid-cols-1 md:grid-cols-3 border border-black md:divide-x max-md:divide-y divide-black">
                {tab.tabData?.map((item, index) => (
                  <div key={index} className="p-6 pb-0 flex flex-col gap-4">
                    <RichText
                      data={item.tabContent as DefaultTypedEditorState}
                    />
                    <div className="flex justify-center relative aspect-video">
                      <ImageMedia
                        resource={item.contentImage}
                        fill
                        imgClassName="object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
      </Tabs>
    </section>
  )
}

export default HowItWorksSection
