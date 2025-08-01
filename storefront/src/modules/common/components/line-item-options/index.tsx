import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"
import { cn } from "src/utilities/ui"

type LineItemOptionsProps = {
  variant: HttpTypes.StoreProductVariant | undefined
  "data-testid"?: string
  "data-value"?: HttpTypes.StoreProductVariant
  className?: string
}

const LineItemOptions = ({
  variant,
  "data-testid": dataTestid,
  "data-value": dataValue,
  className,
}: LineItemOptionsProps) => {
  return (
    // <p
    //   data-testid={dataTestid}
    //   data-value={dataValue}
    //   className={cn("inline-block text-sm  w-full overflow-hidden", {
    //     className,
    //   })}
    // >
    <>
      {variant?.options?.map((option) => {
        return (
          <span key={option.id} className="flex gap-2 font-dm text-sm">
            <span>{option.option?.title}:</span>
            <span className="">{option.value}</span>
          </span>
        )
      })}
    </>
    // </p>
  )
}

export default LineItemOptions
