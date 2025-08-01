// storage-adapter-import-placeholder
import { postgresAdapter } from "@payloadcms/db-postgres"
import { payloadCloudPlugin } from "@payloadcms/payload-cloud"
import { lexicalEditor } from "@payloadcms/richtext-lexical"
import { s3Storage } from "@payloadcms/storage-s3"
import path from "path"
import { buildConfig } from "payload"
import { fileURLToPath } from "url"
import sharp from "sharp"

import { Users } from "./collections/Users"
import { Media } from "./collections/Media"
import { Pages } from "./collections/Pages"
import { Posts } from "./collections/Posts"
import { Categories } from "./collections/Categories"
import { Blogs } from "./collections/Blogs"
import { Testimonials } from "./collections/Testimonials"
import { Header } from "./blocks/Header/config"
import { OfferSection } from "./blocks/OfferSection/config"
import { FooterLayouts } from "./blocks/Footer/config"
import { plugins } from "./plugins"
import { Faqs } from "./collections/Faqs"
import { Products } from "./collections/Products"
import { BlogTags } from "./collections/BlogTags"
import { BlogCategories } from "./collections/BlogCategories"
import { ProductTags } from "./collections/ProductTags/config"
import { SignUpInfo } from "./collections/SignUpInfo/config"

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Pages,
    Posts,
    Blogs,
    Users,
    Categories,
    Media,
    Testimonials,
    Faqs,
    Products,
    BlogTags,
    BlogCategories,
    ProductTags,
    SignUpInfo,
  ],
  globals: [FooterLayouts, OfferSection, Header],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
  }),
  sharp,
  plugins: [
    ...plugins,
    payloadCloudPlugin(),
    ...(process.env.MINIO_S3_BUCKET &&
    process.env.MINIO_S3_ACCESS_KEY_ID &&
    process.env.MINIO_S3_SECRET_ACCESS_KEY &&
    process.env.MINIO_S3_REGION
      ? [
          s3Storage({
            collections: {
              media: true,
            },
            bucket: process.env.MINIO_S3_BUCKET!,
            config: {
              credentials: {
                accessKeyId: process.env.MINIO_S3_ACCESS_KEY_ID!,
                secretAccessKey: process.env.MINIO_S3_SECRET_ACCESS_KEY!,
              },
              region: process.env.MINIO_S3_REGION,
              endpoint: process.env.MINIO_S3_ENDPOINT,
              forcePathStyle: true,
              // ... Other S3 configuration
            },
          }),
        ]
      : []),
    // storage-adapter-placeholder
  ],
})
