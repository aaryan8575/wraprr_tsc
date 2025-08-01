import { FooterLayout1 as FooterLayout1Type } from "src/payload-types"
// import Image from "next/image"
import Link from "next/link"
import React from "react"
import MapIcon from "../../../../public/icons/mapIcon.svg"
import PhoneIcon from "../../../../public/icons/phoneIcon.svg"
import EmailIcon from "../../../../public/icons/emailIcon.svg"
import Accordion from "src/modules/products/components/product-tabs/accordion"
import { ImageMedia } from "src/components/Media/ImageMedia"
import RichText from "src/components/RichText"
import { DefaultTypedEditorState } from "@payloadcms/richtext-lexical"
import { CMSLink } from "src/components/Link"
import { cn } from "src/utilities/ui"
import Image from "next/image"

const FooterLayout1 = ({
  columnsLinks,
  socialLinks,
  contact,
  footerLogo,
}: FooterLayout1Type) => {
  // const whatsappImage = whatsappIcon as Media
  const colsSpanClasses = {
    full: "3",
    oneThird: "1",
    twoThirds: "2",
  }

  return (
    <footer className="pt-8 pb-8">
      {/* Main Footer */}
      {/* Mobile Accordion Footer */}
      <div className="block md:hidden py-4">
        <Accordion type="single" collapsible>
          {columnsLinks &&
            columnsLinks.length > 0 &&
            columnsLinks.map((section, index) => {
              return (
                <Accordion.Item
                  key={index}
                  value={section?.columnTitle as string}
                  title={section?.columnTitle as string}
                >
                  <ul className="flex flex-col gap-2 mt-2">
                    {section?.links &&
                      section?.links.length > 0 &&
                      section?.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <CMSLink
                            {...link.link}
                            className="text-body text-black/50"
                          />
                        </li>
                      ))}
                  </ul>
                </Accordion.Item>
              )
            })}
          <Accordion.Item value="contact" title={contact?.title || "Contact"}>
            <div className="flex flex-col gap-4 mt-2">
              {contact?.email && (
                <div className="flex items-center gap-3">
                  <EmailIcon className="w-6 h-5" />
                  <a
                    href={`mailto:${contact?.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-base font-dm"
                  >
                    {contact?.email}
                  </a>
                </div>
              )}
              {contact?.whatsappNumber && (
                <div className="flex items-center gap-3">
                  <PhoneIcon className="w-6 h-6" />
                  <a
                    href={`tel:${contact?.whatsappNumber}`}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-base"
                  >
                    {contact?.whatsappNumber}
                  </a>
                </div>
              )}
              {contact?.address && (
                <div className="flex items-start gap-3">
                  <MapIcon className="w-7 h-6" />
                  <span className="text-muted-foreground hover:text-primary transition-colors duration-200 text-base">
                    {contact?.address}
                  </span>
                </div>
              )}
            </div>
          </Accordion.Item>
        </Accordion>
      </div>
      {/* Desktop Footer */}
      <div className="hidden md:block">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-4">
          {/* Navigation Sections */}
          {columnsLinks &&
            columnsLinks.length > 0 &&
            columnsLinks.map((section, index) => {
              const { size } = section
              return (
                <div
                  key={index}
                  className="flex flex-col gap-4"
                  // className={cn(
                  //   `flex flex-col gap-4 col-span-1 lg:col-span-${
                  //     colsSpanClasses[size!]
                  //   }`,
                  //   {
                  //     "md:col-span-2": size !== "full",
                  //   }
                  // )}
                >
                  <h3 className="text-lg font-medium font-caslon">
                    {section.columnTitle}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {section?.links &&
                      section?.links.length > 0 &&
                      section?.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <CMSLink
                            {...link.link}
                            className="text-body text-black/50"
                          />
                        </li>
                      ))}
                  </ul>
                </div>
              )
            })}

          {/* Contact Section */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium font-caslon">
              {contact?.title || "Contact"}
            </h3>
            <div className="flex flex-col gap-4">
              {contact?.email && (
                <div className="flex items-center gap-3">
                  <EmailIcon className="w-6 h-5" />
                  <a
                    href={`mailto:${contact?.email}`}
                    className="text-primary transition-colors duration-200 text-body font-dm"
                  >
                    {contact?.email}
                  </a>
                </div>
              )}
              {contact?.whatsappNumber && (
                <div className="flex items-center gap-3">
                  <PhoneIcon className="w-6 h-6" />
                  <a
                    href={`tel:${contact?.whatsappNumber}`}
                    className="text-primary transition-colors duration-200 text-body"
                  >
                    {contact?.whatsappNumber}
                  </a>
                </div>
              )}
              {contact?.address && (
                <div className="flex items-start gap-3">
                  <MapIcon className="w-7 h-6" />
                  <span className="text-primary transition-colors duration-200 text-body">
                    {contact?.address}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="flex justify-between items-stretch gap-2 border border-black ">
        {/* Logo */}

        <Link href={"/"} className="p-2 py-1">
          {footerLogo ? (
            <ImageMedia resource={footerLogo} />
          ) : (
            <Image
              alt="footerlogo"
              width={100}
              height={100}
              src={"/images/Wraprr_Logo.png"}
            />
          )}
        </Link>

        {/* Social Links */}
        {socialLinks && socialLinks.length > 0 && (
          <div className="flex">
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.url || ""}
                className="h-full flex items-center border-l border-black px-3"
                aria-label={social.label || undefined}
              >
                <ImageMedia
                  resource={social.icon}
                  imgClassName="w-4 aspect-square"
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </footer>
  )
}

export default FooterLayout1
