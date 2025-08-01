import React from "react"
import { BlogsSelect } from "src/payload-types"
import { ImageMedia } from "../Media/ImageMedia"

type Props = {
  data: BlogsSelect[]
}

const BlogDetailHero = ({ data }: Props) => {
  return (
    <div className="border border-black">
      <div className="grid md:grid-cols-2 max-md:divide-y md:divide-x divide-black">
        <h1 className="font-caslon p-10 text-heading2 font-medium">
          {data?.[0]?.blogTitle}
        </h1>
        <div className="flex flex-col">
          <p className="h-full font-dm p-4 flex items-center text-sm">
            {data?.[0]?.description}
          </p>
          <div className="grid md:grid-cols-3 border-t items-end border-black md:divide-x max-md:divide-y divide-black">
            <div className="py-2 px-4 h-full">
              <p className="font-dm text-sm">Publish Time</p>
              <p className="text-wrap text-sm text-gray">
                {typeof data?.[0]?.publishedAt === "string"
                  ? new Date(data[0].publishedAt).toLocaleDateString("en-US", {
                      weekday: "long",
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })
                  : ""}
              </p>
            </div>
            <div className="py-2 px-4 h-full">
              <p className="font-dm text-sm">Category</p>
              <p className="text-sm text-gray">
                {(data[0]?.category as any)?.category_name || ""}
              </p>
            </div>
            <div className="py-2 px-4 h-full">
              <p className="font-dm text-sm">Reading Time</p>
              <p className="text-sm text-gray">15 Min</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative sm:aspect-[16/5] aspect-square overflow-hidden w-full">
        <ImageMedia
          resource={data?.[0]?.heroImage}
          fill
          imgClassName="object-cover h-full"
        />
      </div>
    </div>
  )
}

export default BlogDetailHero
