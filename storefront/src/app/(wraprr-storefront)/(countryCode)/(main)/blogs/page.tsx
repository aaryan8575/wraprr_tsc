export const dynamic = "force-dynamic"
import configPromise from "@payload-config"
import { getPayload } from "payload"
import { draftMode } from "next/headers"
import React from "react"

import { RenderBlocks } from "src/blocks/RenderBlocks"
import { RenderHero } from "src/heros/RenderHero"
import { PayloadRedirects } from "src/components/PayloadRedirects"
import { LivePreviewListener } from "src/components/LivePreviewListener"
import { queryPageBySlug } from "../[slug]/page"

// export async function generateStaticParams() {
//   const payload = await getPayload({ config: configPromise })
//   const pages = await payload.find({
//     collection: "pages",
//     draft: false,
//     limit: 1000,
//     overrideAccess: false,
//     pagination: false,
//     select: {
//       slug: true,
//     },
//   })

//   const params = pages.docs
//     ?.filter((doc) => {
//       return doc.slug !== "home"
//     })
//     .map(({ slug }) => {
//       return { slug }
//     })

//   return params
// }

type Args = {
  params: Promise<{
    // slug?: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()

  const slug = "blogs"
  const url = "/" + slug

  // const page = await queryPageBySlug({ slug })
  let page = null
  try {
    page = await queryPageBySlug({ slug })
  } catch (error) {
    return <PayloadRedirects url={url} />
  }

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { layout, hero } = page

  return (
    <article
    // className="pt-16 pb-24"
    >
      <PayloadRedirects disableNotFound url={url} />
      {draft && <LivePreviewListener />}
      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} slug={slug} />
    </article>
  )
}
