export const dynamic = "force-dynamic"

import type { Metadata } from "next"

import configPromise from "@payload-config"
import { getPayload } from "payload"
import { draftMode } from "next/headers"
import React, { cache } from "react"

import { RenderBlocks } from "src/blocks/RenderBlocks"
import { RenderHero } from "src/heros/RenderHero"
import { generateMeta } from "src/utilities/generateMeta"
import PageClient from "./page.client"
import { PayloadRedirects } from "src/components/PayloadRedirects"
import { LivePreviewListener } from "src/components/LivePreviewListener"
import { queryPageBySlug } from "../../[slug]/page"
import { DEFAULT_REGION } from "@lib/util/constant"

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const blogs = await payload.find({
    collection: "blogs",
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = blogs.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await paramsPromise

  const url = "/" + slug

  // let blog: RequiredDataFromCollectionSlug<'blogs'> | null

  const blog = await queryPageBySlug({
    slug: slug!,
  })

  if (!blog) {
    return <PayloadRedirects url={url} />
  }
  const { hero, layout } = blog

  return (
    <article
    // className="pt-16 pb-24"
    >
      <PageClient />
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} slug={slug} />
    </article>
  )
}

export async function generateMetadata({
  params: paramsPromise,
}: Args): Promise<Metadata> {
  const { slug } = await paramsPromise
  const page = await queryBlogBySlug({
    slug: slug!,
  })

  return generateMeta({ doc: page })
}

const queryBlogBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: "blogs",
    draft,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
