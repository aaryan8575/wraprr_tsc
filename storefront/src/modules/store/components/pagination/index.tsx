"use client"

import { clx } from "@medusajs/ui"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import LeftArrow from "../../../../../public/icons/left_arrow.svg"
import RightArrow from "../../../../../public/icons/right_arrow.svg"

export function Pagination({
  page,
  totalPages,
  "data-testid": dataTestid,
}: {
  page: number
  totalPages: number
  "data-testid"?: string
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Helper function to generate an array of numbers within a range
  const arrayRange = (start: number, stop: number) =>
    Array.from({ length: stop - start + 1 }, (_, index) => start + index)

  // Function to handle page changes
  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set("page", newPage.toString())
    router.push(`${pathname}?${params.toString()}`)
  }

  // Function to render a page button
  const renderPageButton = (
    p: number,
    label: string | number,
    isCurrent: boolean
  ) => (
    <button
      key={p}
      className={clx("txt-xlarge-plus text-ui-fg-muted", {
        "text-ui-fg-base hover:text-ui-fg-subtle": isCurrent,
      })}
      disabled={isCurrent}
      onClick={() => handlePageChange(p)}
    >
      {label}
    </button>
  )

  // Function to render ellipsis
  const renderEllipsis = (key: string) => (
    <span
      key={key}
      className="txt-xlarge-plus text-ui-fg-muted items-center cursor-default"
    >
      ...
    </span>
  )

  // Function to render page buttons based on the current page and total pages
  const renderPageButtons = () => {
    const buttons = []

    if (totalPages <= 7) {
      // Show all pages
      buttons.push(
        ...arrayRange(1, totalPages).map((p) =>
          renderPageButton(p, p, p === page)
        )
      )
    } else {
      // Handle different cases for displaying pages and ellipses
      if (page <= 4) {
        // Show 1, 2, 3, 4, 5, ..., lastpage
        buttons.push(
          ...arrayRange(1, 5).map((p) => renderPageButton(p, p, p === page))
        )
        buttons.push(renderEllipsis("ellipsis1"))
        buttons.push(
          renderPageButton(totalPages, totalPages, totalPages === page)
        )
      } else if (page >= totalPages - 3) {
        // Show 1, ..., lastpage - 4, lastpage - 3, lastpage - 2, lastpage - 1, lastpage
        buttons.push(renderPageButton(1, 1, 1 === page))
        buttons.push(renderEllipsis("ellipsis2"))
        buttons.push(
          ...arrayRange(totalPages - 4, totalPages).map((p) =>
            renderPageButton(p, p, p === page)
          )
        )
      } else {
        // Show 1, ..., page - 1, page, page + 1, ..., lastpage
        buttons.push(renderPageButton(1, 1, 1 === page))
        buttons.push(renderEllipsis("ellipsis3"))
        buttons.push(
          ...arrayRange(page - 1, page + 1).map((p) =>
            renderPageButton(p, p, p === page)
          )
        )
        buttons.push(renderEllipsis("ellipsis4"))
        buttons.push(
          renderPageButton(totalPages, totalPages, totalPages === page)
        )
      }
    }

    return buttons
  }

  // Render the component
  return (
    <div className="flex justify-center w-full mt-12 pb-6">
      <div
        className="flex gap-0 items-end border border-black"
        data-testid={dataTestid}
      >
        {/* Left Arrow */}
        <button
          className={clx(
            "w-10 h-10 flex items-center justify-center border-r border-black transition",
            page === 1
              ? "text-gray-300 cursor-not-allowed bg-white"
              : "hover:bg-gray-100"
          )}
          disabled={page === 1}
          onClick={() => handlePageChange(page - 1)}
          aria-label="Previous page"
        >
          <LeftArrow />
        </button>

        {/* Page Buttons */}
        {renderPageButtons().map((btn, idx) => {
          // For page buttons, add border and background
          if (btn.type === "button") {
            const isCurrent = btn.props.isCurrent || btn.props.disabled
            return (
              <button
                key={btn.key}
                disabled={btn.props.disabled}
                onClick={btn.props.onClick}
                className={clx(
                  "w-10 h-10 flex items-center justify-center border-r border-black text-lg font-light transition",
                  isCurrent ? "bg-[#EEE8D8]" : "bg-white hover:bg-gray-100"
                )}
                style={{
                  // fontWeight: isCurrent ? "bold" : "normal",
                  borderRight:
                    idx === renderPageButtons().length - 1 ? "none" : undefined,
                }}
              >
                {btn.props.children}
              </button>
            )
          }
          // For ellipsis
          if (btn.type === "span") {
            return (
              <span
                key={btn.key}
                className="w-10 h-10 flex items-center justify-center text-2xl text-gray-400 border-r border-black bg-white"
              >
                ...
              </span>
            )
          }
          return btn
        })}

        {/* Right Arrow */}
        <button
          className={clx(
            "w-10 h-10 flex items-center justify-center transition border-black",
            page === totalPages
              ? "text-gray-300 cursor-not-allowed bg-white border-l bg-[#4CAE47]"
              : "text-white border-l border-r-0 bg-[#4CAE47]"
          )}
          disabled={page === totalPages}
          onClick={() => handlePageChange(page + 1)}
          aria-label="Next page"
        >
          <RightArrow />
        </button>
      </div>
    </div>
  )
}
