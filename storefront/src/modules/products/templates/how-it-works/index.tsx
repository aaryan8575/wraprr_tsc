import React from "react"
import BrowseIcon from "../../../../../public/icons/browse_discover.svg"
import CustomizeIcon from "../../../../../public/icons/customize.svg"
import ApproveIcon from "../../../../../public/icons/approve_finish.svg"

type Props = {}

const steps = [
  {
    icon: <BrowseIcon />,
    title: "Browse & Discover",
    description:
      "Browse our catalog to find your perfect sustainable packaging solution.",
  },
  {
    icon: <CustomizeIcon />,
    title: "Customize",
    description:
      "Browse our catalog to find your perfect sustainable packaging solution.",
  },
  {
    icon: <ApproveIcon />,
    title: "Approve & Finish",
    description:
      "Browse our catalog to find your perfect sustainable packaging solution.",
  },
]

const HowItWorks = (props: Props) => {
  return (
    <div className="p-8 px-container">
      <h2 className="font-normal mb-8">How it works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 rounded-none overflow-hidden border border-black max-md:divide-y md:divide-x divide-black">
        {steps.map((step, idx) => (
          <div
            key={step.title}
            className={`flex-1 p-12 flex flex-col items-start gap-10`}
          >
            <div className="flex flex-col gap-2">
              <div className="">{step.icon}</div>
              <h3 className="font-normal text-xl">{step.title}</h3>
            </div>
            <div className="text-[#555] text-base">{step.description}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HowItWorks
