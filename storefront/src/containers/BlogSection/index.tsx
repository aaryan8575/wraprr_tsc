"use client"
import { BlogsSelect } from "src/payload-types"
import BlogCard from "src/components/BlogCard"
import BlogDetailHero from "src/components/BlogDetailHero"
import PayloadPagination from "src/components/PayloadPagination"
import React, { useState } from "react"
import { cn } from "src/utilities/ui"

const BlogSection = ({
  data,
  selectedCollection,
  slug,
  pageSize = 4, // default to 4 if not provided
}: {
  data: BlogsSelect[]
  selectedCollection: string
  slug?: string
  pageSize?: number
}) => {
  const [currentPage, setCurrentPage] = useState(1)

  // Calculate the blogs to show for the current page
  const startIdx = (currentPage - 1) * pageSize
  const endIdx = startIdx + pageSize
  const paginatedData = data.slice(startIdx, endIdx)

  return (
    <>
      <div className="px-container">
        {/* Header Section */}
        {/* <div className="flex max-lg:flex-col justify-between gap-8">
          <div className="flex max-lg:flex-col gap-2 md:gap-8 lg:gap-12">
            <p className="text-gray text-caption">{blockHeading?.blockfor}</p>
            <h2 className="text-heading1 max-w-2xl font-medium font-caslon">
              {blockHeading?.headingText}
            </h2>
          </div>
          <div className="flex justify-end items-end">
            <Button
              asChild
              variant="ghost"
              className="text-sm text-ellipsis tracking-wider uppercase underline underline-offset-8"
            >
              <Link href={`/${selectedCollection}`}>
                Explore all {selectedCollection}
              </Link>
            </Button>
          </div>
        </div> */}

        {/* Blog Grid */}
        {slug === "home" || slug === "blogs" ? (
          <>
            <div
              className={cn("grid grid-cols-1 lg:grid-cols-3 blog-list", {
                // "md:grid-cols-2": slug === "blogs",
              })}
            >
              {paginatedData.map((blog) => {
                if (!blog.blogTitle) {
                  return null
                }
                return (
                  <div
                    key={blog.slug as unknown as string}
                    className={cn("blog-card border border-black", {
                      "md:mb-10": slug === "blogs",
                    })}
                  >
                    <BlogCard
                      blog={blog}
                      selectedCollection={selectedCollection}
                    />
                  </div>
                )
              })}
            </div>
            {slug === "blogs" && (
              <PayloadPagination
                pageSize={pageSize}
                total={data.length}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        ) : (
          <BlogDetailHero data={data} />
        )}
      </div>
    </>
  )
}

export default BlogSection
