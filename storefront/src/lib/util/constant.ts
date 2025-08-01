export const IS_BROWSER = typeof window !== "undefined"

export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL
  ? process.env.NEXT_PUBLIC_BASE_URL
  : "http://localhost:8000"

export const DEFAULT_REGION = process.env.NEXT_PUBLIC_DEFAULT_REGION
  ? process.env.NEXT_PUBLIC_DEFAULT_REGION
  : "us"

export const SITE_NAME = "Medusa Storefront"
export const SITE_TITLE = "Medusa Storefront"
export const SITE_DESC =
  "An e-commerce site is an online platform where businesses showcase and sell products or services. It provides customers with a convenient shopping experience, featuring product catalogs, detailed descriptions, secure payment options, and customer reviews. Designed for seamless navigation across devices, it ensures a user-friendly interface for browsing and purchasing.​"

export const KEYWORDS = "medusa, ecommerce, website"
export const APPLICATION_NAME = "Medusa Storefront"
export const PUBLISHER = "wraprr"
export const AUTHOR = "wraprr"
export const GENERATOR = "Next.js"
export const TWITTER_CREATER = "@wraprr"
export const TWITTER_SITE_ID = "1467726470533754880"
export const FB_APP_ID = "12345667"
export const FB_USER_ID = "12345667"
