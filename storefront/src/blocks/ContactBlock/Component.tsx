import React from "react"

import RichText from "src/components/RichText"
import { CMSLink } from "src/components/Link"
import { ImageMedia } from "src/components/Media/ImageMedia"
import Link from "next/link"
import { Footer } from "src/payload-types"
import { getCachedGlobal } from "src/utilities/getGlobals"
import MapIcon from "../../../public/icons/mapIcon.svg"
import PhoneIcon from "../../../public/icons/phoneIcon.svg"
import EmailIcon from "../../../public/icons/emailIcon.svg"

export const ContactBlock: React.FC<any> = async ({ richText, socialData }) => {
  const footerData = (await getCachedGlobal("footer", 1)()) as Footer

  const contactData = footerData?.layout[0]?.contact
  const socialLinks = footerData?.layout[0]?.socialLinks

  return (
    <div className="bg-white md:border-l md:pl-8 md:ml-4 h-full max-md:px-2 max-md:py-4">
      <div className="p-4 border-2 border-gray/30 flex flex-col gap-6 m-0">
        <div>
          {richText && (
            <RichText className="mb-0" data={richText} enableGutter={false} />
          )}
        </div>
        {contactData && (
          <div className="flex flex-col gap-2 pb-1">
            {contactData.address && (
              <div className="flex px-3 py-2 gap-2 items-center border border-gray/30">
                <MapIcon className="w-7 h-6" />
                <span className="text-caption font-dm">
                  {contactData.address}
                </span>
              </div>
            )}
            {contactData.email && (
              <div className="flex px-3 py-2 gap-2 items-center border border-gray/30">
                <EmailIcon className="w-6 h-5" />
                <a
                  href={`mailto:${contactData.email}`}
                  className="text-caption font-dm"
                >
                  {contactData.email}
                </a>
              </div>
            )}
            {contactData.whatsappNumber && (
              <div className="flex px-3 py-2 gap-2 items-center border border-gray/30">
                <PhoneIcon className="w-6 h-6" />
                <a
                  href={`tel:${contactData?.whatsappNumber}`}
                  className="text-caption font-dm"
                >
                  {contactData?.whatsappNumber}
                </a>
              </div>
            )}
          </div>
        )}
        <div className="h-[1px] w-full bg-black" />
        <div className="flex flex-col gap-2">
          <div>
            {socialData && socialData?.richText && (
              <RichText
                className="mb-0"
                data={socialData?.richText}
                enableGutter={false}
              />
            )}
          </div>
          {socialLinks && socialLinks.length > 0 && (
            <div className="flex w-max border border-black divide-x divide-black">
              {socialLinks.map((social, idx: number) => (
                <Link
                  key={idx}
                  href={social?.url}
                  className="p-4"
                  aria-label={social.label || undefined}
                >
                  <ImageMedia resource={social.icon} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
