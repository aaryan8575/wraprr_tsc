"use client"
import { ChevronLeft, ChevronRight } from "lucide-react"
import React from "react"

interface PayloadPaginationProps {
  pageSize: number
  total: number
  currentPage: number
  onPageChange: (page: number) => void
}

const PayloadPagination: React.FC<PayloadPaginationProps> = ({
  pageSize,
  total,
  currentPage,
  onPageChange,
}) => {
  const totalPages = Math.ceil(total / pageSize)
  if (totalPages <= 1) return null

  const handlePageClick = (page: number) => {
    if (page !== currentPage && page > 0 && page <= totalPages) {
      onPageChange(page)
    }
  }

  return (
    <div className="flex justify-center mt-8 space-x-2">
      <button
        onClick={() => handlePageClick(currentPage - 1)}
        disabled={currentPage === 1}
        className={`w-8 h-8 border border-gray-400 flex items-center justify-center ${
          currentPage === 1
            ? "opacity-50 cursor-not-allowed"
            : "hover:bg-gray-100"
        }`}
        aria-label="Previous page"
      >
        <ChevronLeft />
      </button>
      {[...Array(totalPages)].map((_, idx) => {
        const page = idx + 1
        return (
          <button
            key={page}
            onClick={() => handlePageClick(page)}
            className={`w-8 h-8 border border-gray-400 flex items-center justify-center ${
              page === currentPage
                ? "bg-green-600 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        )
      })}
      <button
        onClick={() => handlePageClick(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`w-8 h-8 border border-gray-400 flex items-center justify-center ${
          currentPage === totalPages
            ? "opacity-50 cursor-not-allowed"
            : "hover:bg-gray-100"
        }`}
        aria-label="Next page"
      >
        <ChevronRight />
      </button>
    </div>
  )
}

export default PayloadPagination
