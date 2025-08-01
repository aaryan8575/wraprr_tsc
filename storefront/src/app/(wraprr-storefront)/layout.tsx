import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "../../styles/globals.css"
import { DM_Sans, Libre_Caslon_Text } from "next/font/google"
// import localFont from "next/font/local"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

// const dmSans = localFont({
//   src: "../../../public/fonts/DMSans-VariableFont_opsz,wght.ttf",
//   variable: "--font-dm-sans",
//   display: "swap",
// })

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-dm-sans",
})

const libreCaslonText = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-libre-caslon-text",
})

// const libreCaslonText = localFont({
//   src: "../../../public/fonts/LibreCaslonText-Regular.ttf",
//   variable: "--font-libre-caslon-text",
//   display: "swap",
// })

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="light">
      <body>
        <main
          className={`relative ${dmSans.variable} ${libreCaslonText.variable}`}
        >
          {props.children}
        </main>
      </body>
    </html>
  )
}
