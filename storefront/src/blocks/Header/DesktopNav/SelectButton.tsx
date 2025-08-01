"use client"
import { ChevronDown } from "lucide-react"
import Link from "next/link"
import React, { useRef, useState, useEffect } from "react"
import { CMSLink } from "src/components/Link"

// No shadcn or native <select>

type Props = { headerData: any; variant?: "desktop" | "mobile" }

const SelectButton = ({ headerData, variant }: Props) => {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [open])

  const handleSelect = (link: string) => {
    setOpen(false)
    if (link) {
      window.location.href = link
    }
  }

  // Add responsive class if desktop variant

  return (
    <div
      className={`flex gap-4 items-center ${
        variant === "desktop" ? "max-md:hidden" : ""
      }`}
      ref={dropdownRef}
    >
      {/* Custom Dropdown */}
      <div className="relative">
        <button
          className="w-full px-4 bg-beige py-1 text-body flex items-center justify-between font-dm"
          onClick={() => setOpen((prev) => !prev)}
          type="button"
        >
          {"Products"}

          <ChevronDown
            className={`ml-2 w-4 h-4 transition-transform ${
              open ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
        {open && (
          <ul className="absolute left-0 z-10 mt-2 w-full bg-white border shadow-lg max-h-60 overflow-auto">
            {headerData?.productSelect?.map((product: any, idx: number) => (
              <li
                key={idx}
                className="px-4 py-2 hover:bg-beige cursor-pointer text-body font-dm"
                onClick={() => handleSelect(product.link)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSelect(product.link)
                }}
                role="option"
                aria-selected="false"
              >
                {product?.title}
              </li>
            ))}
          </ul>
        )}
      </div>
      {headerData?.links?.length > 0 && (
        <CMSLink {...headerData?.links[0]?.link} />
      )}
      {/* <CMSLink key={...headerData.links[0].link} /> */}
    </div>
  )
}

export default SelectButton
