import React from "react"

import type { CallToActionBlock as CTABlockProps } from "src/payload-types"

import RichText from "src/components/RichText"
import { CMSLink } from "src/components/Link"
import PurposeSection from "src/containers/PurposeSection"
import HowItWorksSection from "src/containers/HowItWorksSection"
import SectionHeading from "src/components/SectionHeading"
import WhyUsSection from "src/containers/WhyUsSection"
import ProductFeatures from "@modules/products/templates/product-features"

export const CallToActionBlock: React.FC<CTABlockProps> = ({
  links,
  richText,
  select,
  points,
  images,
  blockType,
  tabs,
  blockfor,
  keypoints,
  patners,
}) => {
  if (select === "section_heading") {
    return (
      <SectionHeading blockfor={blockfor} richText={richText} links={links} />
    )
  } else if (select === "purpose_section") {
    return (
      <PurposeSection
        points={points}
        images={images}
        richText={richText}
        links={links}
        blockType={blockType}
      />
    )
  } else if (select === "how_it_works_section") {
    return <HowItWorksSection richText={richText} tabs={tabs} />
  } else if (select === "why_us_section") {
    return (
      <WhyUsSection
        keypoints={keypoints}
        patners={patners}
        links={links}
        richText={richText}
        images={images}
      />
    )
  } else if (select === "product_features") {
    return <ProductFeatures richText={richText} images={images} />
  } else {
    return (
      <div className="px-container">
        <div className="bg-card rounded border-border border p-4 flex flex-col gap-8 md:flex-row md:justify-between md:items-center">
          <div className="max-w-[48rem] flex items-center">
            {richText && (
              <RichText className="mb-0" data={richText} enableGutter={false} />
            )}
          </div>
          <div className="flex flex-col gap-8">
            {(links || []).map(({ link }, i) => {
              return <CMSLink key={i} size="lg" {...link} />
            })}
          </div>
        </div>
      </div>
    )
  }
}
