import { deleteLineItem } from "@lib/data/cart"
import { Spinner, Trash } from "@medusajs/icons"
import { useState } from "react"
import { Button } from "src/components/ui/button"
import { cn } from "src/utilities/ui"

const DeleteButton = ({
  id,
  children,
  className,
  type = "icon",
}: {
  id: string
  children?: React.ReactNode
  className?: string
  type?: "button" | "icon"
}) => {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async (id: string) => {
    setIsDeleting(true)
    await deleteLineItem(id).catch((err) => {
      setIsDeleting(false)
    })
  }

  return (
    <div className={cn("flex items-center justify-between", className)}>
      {type === "button" ? (
        <Button
          variant={"secondary"}
          className="flex-1 flex gap-x-1 text-white font-light cursor-pointer rounded-none"
          onClick={() => handleDelete(id)}
        >
          {/* {isDeleting ? <Spinner className="animate-spin" /> : <Trash />} */}
          <span>
            {isDeleting ? <Spinner className="animate-spin" /> : children}
          </span>
        </Button>
      ) : (
        <button
          className="flex gap-x-1 cursor-pointer rounded-none"
          onClick={() => handleDelete(id)}
        >
          {isDeleting ? <Spinner className="animate-spin" /> : <Trash />}
          <span>{children}</span>
        </button>
      )}
    </div>
  )
}

export default DeleteButton
