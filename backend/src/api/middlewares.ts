import {
  authenticate,
  defineMiddlewares,
  MiddlewareRoute,
} from "@medusajs/framework";
import upload from "./middlewares/fileUploadMiddleware";

const productCategoryDetailsRoutesMiddlewares: MiddlewareRoute[] = [
  {
    matcher: "/admin/product-category-details/category**",
    method: "POST",
    middlewares: [
      upload.fields([
        { name: "thumbnail", maxCount: 1 },
        {
          name: "media",
          maxCount: 10,
        },
      ]),
    ],
  },
  {
    matcher: "/store/customers",
    method: "POST",
    middlewares: [
      authenticate("customer", ["session", "bearer"], {
        allowUnauthenticated: true,
        allowUnregistered: true,
      }),
    ],
  },
];

export default defineMiddlewares([...productCategoryDetailsRoutesMiddlewares]);
