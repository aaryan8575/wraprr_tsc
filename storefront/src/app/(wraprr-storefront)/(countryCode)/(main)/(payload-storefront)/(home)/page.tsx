import type { Metadata, Viewport } from "next"
import { type RequiredDataFromCollectionSlug } from "payload"
import { draftMode } from "next/headers"
import { RenderBlocks } from "src/blocks/RenderBlocks"
import { getRegion } from "@lib/data/regions"
import PageClient from "./page.client"
import { Media } from "src/payload-types"
import { getBaseURL } from "@lib/util/env"
import { PayloadRedirects } from "src/components/PayloadRedirects"
import { LivePreviewListener } from "src/components/LivePreviewListener"
import { RenderHero } from "src/heros/RenderHero"
import { queryPageBySlug } from "../../[slug]/page"
import {
  BASE_URL,
  DEFAULT_REGION,
  KEYWORDS,
  SITE_DESC,
  SITE_NAME,
  SITE_TITLE,
  TWITTER_CREATER,
  TWITTER_SITE_ID,
} from "@lib/util/constant"

export const viewport: Viewport = {
  themeColor: "white",
}

export async function generateMetadata(): Promise<Metadata> {
  const slug = "home"

  const page = await queryPageBySlug({
    slug,
  })

  const openGraphImages = (page?.meta?.image as Media)?.url
    ? [
        {
          url: (page?.meta?.image as Media)?.url as string,
          width: 1600,
          height: 1200,
        },
      ]
    : [new URL("opengraph-image.jpg", getBaseURL())]

  const twitterImages = (page?.meta?.image as Media)?.url
    ? [
        {
          url: (page?.meta?.image as Media)?.url as string,
          width: 1600,
          height: 1200,
        },
      ]
    : [new URL("twitter-image.jpg", getBaseURL())]

  return {
    metadataBase: new URL(getBaseURL()),
    title: page?.meta?.title || SITE_TITLE,
    description: page?.meta?.description || SITE_DESC,
    keywords: KEYWORDS,
    openGraph: {
      title: page?.meta?.title || SITE_TITLE,
      description: page?.meta?.description || SITE_DESC,
      url: BASE_URL,
      siteName: SITE_NAME,
      locale: "pt_BR",
      type: "website",
      images: [...openGraphImages],
    },
    twitter: {
      card: "summary_large_image",
      title: page?.meta?.title || SITE_TITLE,
      description: page?.meta?.description || SITE_DESC,
      siteId: TWITTER_SITE_ID,
      creator: TWITTER_CREATER,
      creatorId: TWITTER_SITE_ID,
      site: SITE_NAME,
      images: [...twitterImages],
    },
  }
}

type Args = {
  params: Promise<{}>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const slug = "home"
  const countryCode = DEFAULT_REGION
  const url = "/" + slug

  let page: RequiredDataFromCollectionSlug<"pages"> | null

  page = await queryPageBySlug({
    slug,
  })

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { layout, hero } = page

  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  return (
    <>
      {/* For google authentication */}
      {/* <GoogleCode /> */}

      <PageClient />
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} slug={slug} />
    </>
  )
}
