import { listCategories } from "@lib/data/categories"
import CategoryCard from "@modules/categories/component/category-card"
import React from "react"
import { cn } from "src/utilities/ui"

type Props = {}

const CategoriesPage = async (props: Props) => {
  const categories = await listCategories()

  return (
    <section className="flex flex-col gap-6">
      <div>
        <h1 className="font-caslon font-normal leading-none">Categories</h1>
        <p className="pt-6 fon-caslon text-lg">
          {categories?.length} Categories
        </p>
      </div>

      <ul className="grid lg:grid-cols-3 lg:gap-y-10 product-list">
        {categories.map((cat, idx) => {
          return (
            <li
              key={cat.id}
              className={cn(
                "product-card border border-black",
                idx === categories.length - 1 && "last-card"
              )}
            >
              <CategoryCard category={cat} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default CategoriesPage
