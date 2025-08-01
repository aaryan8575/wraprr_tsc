import { loadEnv, Modules, defineConfig } from "@medusajs/utils";
import {
  ADMIN_CORS,
  AUTH_CORS,
  BACKEND_URL,
  COOKIE_SECRET,
  DATABASE_URL,
  JWT_SECRET,
  REDIS_URL,
  RESEND_API_KEY,
  RESEND_FROM_EMAIL,
  SENDGRID_API_KEY,
  SENDGRID_FROM_EMAIL,
  SHOULD_DISABLE_ADMIN,
  STORE_CORS,
  STRIPE_API_KEY,
  STRIPE_WEBHOOK_SECRET,
  WORKER_MODE,
  MINIO_ENDPOINT,
  MINIO_ACCESS_KEY,
  MINIO_SECRET_KEY,
  MINIO_BUCKET,
  MEILISEARCH_HOST,
  MEILISEARCH_ADMIN_KEY,
} from "./src/lib/constants";
import { resolve } from "path";
import { PRODUCT_CATEGORY_DETAILS_MODULE } from "./src/modules/product-category-details";
import { BRAND_MODULE } from "./src/modules/brand";
import { PRODUCT_FEATURE_MODULE } from "./src/modules/product-features";

loadEnv(process.env.NODE_ENV || "development", process.cwd());

const medusaConfig = {
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    // databaseDriverOptions: {
    //   connection: {
    //     ssl: {
    //       rejectUnauthorized: false,
    //     },
    //   },
    // },
    workerMode: process.env.MEDUSA_WORKER_MODE as
      | "shared"
      | "worker"
      | "server",
    redisUrl: process.env.REDIS_URL,
    http: {
      adminCors: ADMIN_CORS || "http://localhost:9000",
      authCors: AUTH_CORS || "http://localhost:9000",
      storeCors: STORE_CORS || "http://localhost:3000",
      jwtSecret: JWT_SECRET,
      cookieSecret: COOKIE_SECRET,
    },
    build: {
      rollupOptions: {
        external: ["@medusajs/dashboard"],
      },
    },
  },
  admin: {
    // backendUrl: BACKEND_URL,
    disable: SHOULD_DISABLE_ADMIN,
  },
  modules: [
    {
      definition: {
        key: PRODUCT_CATEGORY_DETAILS_MODULE,
      },
      resolve: "./src/modules/product-category-details",
    },
    {
      resolve: "@medusajs/medusa/file",
      options: {
        providers: [
          {
            resolve: "@medusajs/medusa/file-s3",
            id: "s3",
            options: {
              file_url: process.env.S3_FILE_URL,
              access_key_id: process.env.S3_ACCESS_KEY_ID,
              secret_access_key: process.env.S3_SECRET_ACCESS_KEY,
              region: process.env.S3_REGION,
              bucket: process.env.S3_BUCKET,
              endpoint: process.env.S3_ENDPOINT,
              additional_client_config: {
                forcePathStyle: true,
              },
            },
          },
        ],
      },
    },
    // {
    //   key: Modules.FILE,
    //   resolve: "@medusajs/file",
    //   options: {
    //     providers: [
    //       ...(MINIO_ENDPOINT && MINIO_ACCESS_KEY && MINIO_SECRET_KEY
    //         ? [
    //             {
    //               resolve: "./src/modules/minio-file",
    //               id: "minio",
    //               options: {
    //                 endPoint: MINIO_ENDPOINT,
    //                 accessKey: MINIO_ACCESS_KEY,
    //                 secretKey: MINIO_SECRET_KEY,
    //                 bucket: MINIO_BUCKET, // Optional, default: medusa-media
    //               },
    //             },
    //           ]
    //         : [
    //             {
    //               resolve: "@medusajs/file-local",
    //               id: "local",
    //               options: {
    //                 upload_dir: "static",
    //                 backend_url: `${BACKEND_URL}/static`,
    //               },
    //             },
    //           ]),
    //     ],
    //   },
    // },
    ...(process.env.REDIS_URL
      ? [
          {
            resolve: "@medusajs/medusa/cache-redis",
            options: {
              redisUrl: process.env.REDIS_URL,
            },
          },
          {
            resolve: "@medusajs/medusa/event-bus-redis",
            options: {
              redisUrl: process.env.REDIS_URL,
            },
          },
          {
            resolve: "@medusajs/medusa/workflow-engine-redis",
            options: {
              redis: {
                url: process.env.REDIS_URL,
              },
            },
          },
        ]
      : []),
    ...((SENDGRID_API_KEY && SENDGRID_FROM_EMAIL) ||
    (RESEND_API_KEY && RESEND_FROM_EMAIL)
      ? [
          {
            key: Modules.NOTIFICATION,
            resolve: "@medusajs/notification",
            options: {
              providers: [
                ...(SENDGRID_API_KEY && SENDGRID_FROM_EMAIL
                  ? [
                      {
                        resolve: "@medusajs/notification-sendgrid",
                        id: "sendgrid",
                        options: {
                          channels: ["email"],
                          api_key: SENDGRID_API_KEY,
                          from: SENDGRID_FROM_EMAIL,
                        },
                      },
                    ]
                  : []),
                // ...(RESEND_API_KEY && RESEND_FROM_EMAIL
                //   ? [
                //       {
                //         resolve: "./src/modules/email-notifications",
                //         id: "resend",
                //         options: {
                //           channels: ["email"],
                //           api_key: RESEND_API_KEY,
                //           from: RESEND_FROM_EMAIL,
                //         },
                //       },
                //     ]
                //   : []),
                {
                  resolve: "./src/modules/postmark",
                  id: "notification-postmark",
                  options: {
                    channels: ["email"],
                    api_key: process.env.POSTMARK_API_KEY,
                    from: process.env.POSTMARK_FROM,
                  },
                },
              ],
            },
          },
        ]
      : []),
    ...(STRIPE_API_KEY && STRIPE_WEBHOOK_SECRET
      ? [
          {
            key: Modules.PAYMENT,
            resolve: "@medusajs/payment",
            options: {
              providers: [
                {
                  resolve: "@medusajs/payment-stripe",
                  id: "stripe",
                  options: {
                    apiKey: STRIPE_API_KEY,
                    webhookSecret: STRIPE_WEBHOOK_SECRET,
                  },
                },
              ],
            },
          },
        ]
      : []),
    {
      definition: {
        key: BRAND_MODULE,
      },
      resolve: "./src/modules/brand",
    },
    {
      definition: {
        key: PRODUCT_FEATURE_MODULE,
      },
      resolve: "./src/modules/product-features",
    },
  ],
  plugins: [
    {
      resolve: "@tsc_tech/medusa-plugin-abandoned-cart",
      options: {
        frontendUrl: process.env.FRONTEND_URL,
      },
    },
    {
      resolve: "@rsc-labs/medusa-documents-v2",
      options: {},
    },
    {
      resolve: "@rokmohar/medusa-plugin-meilisearch",
      options: {
        config: {
          host: process.env.MEILISEARCH_HOST ?? "",
          apiKey: process.env.MEILISEARCH_API_KEY ?? "",
        },
        settings: {
          products: {
            type: "products",
            enabled: true,
            relations: ["categories", "type", "brand"],
            fields: [
              "id",
              "title",
              "description",
              "handle",
              "variant_sku",
              "thumbnail",
              "categories.*",
              "type.*",
              "brand.*",
            ],
            indexSettings: {
              searchableAttributes: [
                "title",
                "description",
                "variant_sku",
                "categories.name",
                "type",
                "brand",
              ],
              displayedAttributes: [
                "id",
                "handle",
                "title",
                "description",
                "variant_sku",
                "thumbnail",
                "categories",
                "type",
                "brand",
              ],
              filterableAttributes: [
                "id",
                "handle",
                "categories.name",
                "type",
                "brand",
              ],
            },
            primaryKey: "id",
            transformer: (product) => {
              const categories = Array.isArray(product.categories)
                ? product.categories.map((c) => ({ name: c.name }))
                : [];

              return {
                id: product.id,
                title: product.title ?? "",
                handle: product.handle ?? "",
                description: product.description ?? "",
                thumbnail: product.thumbnail ?? "",
                categories,
                type: product.type?.value ?? "",
                brand: product?.brand?.name ?? "",
                // tags,
              };
            },
          },
        },
        i18n: {
          // Choose one of the following strategies:
          // 1. Separate index per language
          // strategy: 'separate-index',
          // languages: ['en', 'fr', 'de'],
          // defaultLanguage: 'en',
          // 2. Language-specific fields with suffix
          strategy: "field-suffix",
          languages: ["en", "fr", "de"],
          defaultLanguage: "en",
          translatableFields: ["title", "description"],
        },
      },
    },
    // {
    //   resolve: "@tsc_tech/medusa-plugin-brand",
    //   options: {},
    // },
  ],
};

console.log(JSON.stringify(medusaConfig, null, 2));
export default defineConfig(medusaConfig);
