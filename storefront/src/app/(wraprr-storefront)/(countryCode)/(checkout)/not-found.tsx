import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "404",
  description: "Something went wrong",
}

export default async function NotFound() {
  return (
    <section className="min-h-[90vh] grid place-items-center">
      <div className="w-full max-w-screen-sm mx-auto grid sm:grid-cols-[60%_40%] sm:divide-x divide-black border border-black">
        <div className="flex justify-center items-center p-8 max-sm:border-b border-black">
          <div>
            <h1 className="text-[80px]">404</h1>
            <p className="font-light text-base text-gray font-dm">
              This page isn&apos;t wrapped yet.
              <br />
              Let&apos;s wrap things up and head{" "}
              <Link href="/" className="text-secondary underline">
                home
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="relative max-sm:w-[65%] sm:w-full aspect-square">
          <Image
            src="/images/notfound.png"
            alt="Empty box illustration"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}
