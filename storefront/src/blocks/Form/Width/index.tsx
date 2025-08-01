import * as React from "react"

export const Width: React.FC<{
  children: React.ReactNode
  className?: string
  width?: number | string
}> = ({ children, className, width }) => {
  return (
    <div className={className} style={{ width: "100%", padding: "0.5rem" }}>
      <style jsx>{`
        @media (min-width: 640px) {
          div {
            max-width: ${width
              ? typeof width === "number"
                ? `${width}%`
                : width
              : "100%"};
          }
        }
      `}</style>
      {children}
    </div>
  )
}
