import React from "react"
import { ImageMedia } from "../Media/ImageMedia"
import { formatDate } from "src/utilities/formatDateTime"
import { CMSLink } from "../Link"
import { BlogsSelect } from "src/payload-types"

type Props = {
  blog: BlogsSelect
  selectedCollection: string
}

const BlogCard = ({ blog, selectedCollection }: Props) => {
  return (
    <div
      key={blog.slug as unknown as string}
      className="flex flex-col divide-y divide-black h-full"
    >
      <div className="aspect-video overflow-hidden w-full">
        <ImageMedia
          resource={blog?.heroImage}
          imgClassName="w-full h-full object-cover"
        />
      </div>
      <div className="p-6 flex flex-col flex-1 gap-8 justify-between">
        <div className="flex flex-col gap-8">
          <p className="text-text-light text-caption">
            {formatDate(blog?.publishedAt as unknown as string)}
          </p>
          <h3 className="text-foreground font-medium leading-snug">
            {blog?.blogTitle}
          </h3>
        </div>
        <CMSLink
          url={`/blogs/${blog.slug}`}
          className="text-caption font-dm font-medium tracking-wider self-start w-max uppercase underline underline-offset-8 px-0"
        >
          {`EXPLORE ${selectedCollection}`}
        </CMSLink>
      </div>
    </div>
  )
}

export default BlogCard
