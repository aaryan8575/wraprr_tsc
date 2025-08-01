import React from "react"

import { ArrowRight } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "src/components/ui/accordion"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "src/components/ui/tabs"
import { FaqsSelect } from "src/payload-types"

const FaqSection = ({
  data,
  selectedCollection,
}: {
  data: FaqsSelect[]
  selectedCollection: string
}) => {
  const filteredData = data.filter((faq) => !faq.draft)

  return (
    <div className="px-container">
      <div className="border border-black divide-y divide-black">
        <div className="grid grid-cols-2 px-4 py-2">
          <h3 className="font-caslon text-heading1 font-medium">FAQs.</h3>
          <h3 className="font-caslon text-heading1 font-medium max-md:hidden">
            Ans
          </h3>
        </div>
        <div className="hidden md:block">
          <Tabs
            defaultValue={filteredData.length > 0 ? "0" : undefined}
            orientation="vertical"
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-0  divide-x divide-black"
          >
            <TabsList className="flex flex-col h-auto w-full bg-transparent p-0">
              {filteredData &&
                filteredData.length > 0 &&
                filteredData.map((faq, index) => (
                  <TabsTrigger
                    key={index}
                    value={index.toString()}
                    className="w-full text-subtitle font-caslon text-wrap text-left flex justify-between border border-t-0 border-x-0 border-b-black last:border-b-0 p-4 py-6 rounded-none data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground hover:bg-gray-50 transition-colors"
                  >
                    {faq.question}
                    <span className="text-white">
                      <ArrowRight />
                    </span>
                  </TabsTrigger>
                ))}
            </TabsList>

            <div className="hidden md:block">
              {filteredData &&
                filteredData.length > 0 &&
                filteredData.map((faq, index) => (
                  <TabsContent
                    key={index}
                    value={index.toString()}
                    className="p-4 m-0"
                  >
                    <div className="flex flex-col gap-8">
                      <span className="text-lg">✱</span>
                      <p className="text-heading5 font-normal font-dm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </TabsContent>
                ))}
            </div>
          </Tabs>
        </div>

        {/* Mobile Accordion - shown on screens smaller than md */}
        <div className="md:hidden">
          <Accordion
            type="single"
            collapsible
            defaultValue={filteredData.length > 0 ? "0" : undefined}
            className="w-full"
          >
            {filteredData &&
              filteredData.length > 0 &&
              filteredData.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={index.toString()}
                  className="border-b border-black last:border-b-0"
                >
                  <AccordionTrigger className="px-4 py-3 text-left hover:no-underline hover:bg-gray-50 data-[state=open]:bg-secondary data-[state=open]:text-secondary-foreground transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="p-4">
                    <div className="flex flex-col gap-4">
                      <span className="text-lg">✱</span>
                      <p className="text-heading4 font-dm font-normal leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
          </Accordion>
        </div>
      </div>
    </div>
  )
}

export default FaqSection
