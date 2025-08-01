"use client"

import { deleteLineItem, updateLineItem } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import { Minus, Plus, Trash } from "lucide-react"
import { useState } from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "src/components/ui/alert-dialog"
import Spinner from "@modules/common/icons/spinner"
import { cn } from "src/utilities/ui"
import { Button } from "src/components/ui/button"

type Props = {
  item: HttpTypes.StoreCartLineItem
  variant?: "default" | "custom"
}

const UpdateButton = ({ item, variant = "default" }: Props) => {
  const [isIncrementing, setIsIncrementing] = useState(false)
  const [isDecrementing, setIsDecrementing] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleUpdate = async (updatedItem: {
    lineId: string
    quantity: number
  }) => {
    if (updatedItem.quantity > item.quantity) {
      setIsIncrementing(true)
    } else {
      setIsDecrementing(true)
    }

    try {
      await updateLineItem(updatedItem)
    } catch (err) {
      console.error(err)
    } finally {
      setIsIncrementing(false)
      setIsDecrementing(false)
    }
  }

  const handleDelete = async (id: string) => {
    setIsDeleting(true)
    try {
      await deleteLineItem(id)
    } catch (err) {
      console.error(err)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div
      className={cn("flex rounded-lg shadow-sm shadow-black/5", {
        ["w-full"]: variant === "custom",
      })}
    >
      {item.quantity > 1 ? (
        <Button
          className={cn(`rounded-none shadow-none focus-visible:z-10`, {
            ["flex-1"]: variant === "custom",
          })}
          variant="default"
          size="icon"
          aria-label="Decrease Quantity"
          disabled={isDecrementing}
          onClick={() =>
            handleUpdate({ lineId: item.id, quantity: item.quantity - 1 })
          }
        >
          {isDecrementing ? (
            <Spinner />
          ) : (
            <Minus size={16} strokeWidth={2} aria-hidden="true" />
          )}
        </Button>
      ) : (
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              className={cn(`rounded-none shadow-none focus-visible:z-10`, {
                ["flex-1"]: variant === "custom",
              })}
              variant="default"
              size="icon"
              aria-label="Delete Item"
              disabled={isDeleting}
            >
              {isDeleting ? (
                <Spinner />
              ) : (
                <Trash size={16} strokeWidth={2} aria-hidden="true" />
              )}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete this
                item from your cart.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                type="button"
                onClick={() => handleDelete(item.id)}
              >
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
      <span
        className={cn(
          "flex items-center justify-center border border-input text-sm font-medium px-4",
          {
            ["flex-1 px-0"]: variant === "custom",
          }
        )}
      >
        {item.quantity}
      </span>
      <Button
        className={cn(`rounded-none shadow-none focus-visible:z-10`, {
          ["flex-1"]: variant === "custom",
        })}
        variant="default"
        size="icon"
        aria-label="Increase Quantity"
        disabled={isIncrementing}
        onClick={() =>
          handleUpdate({ lineId: item.id, quantity: item.quantity + 1 })
        }
      >
        {isIncrementing ? (
          <Spinner />
        ) : (
          <Plus size={16} strokeWidth={2} aria-hidden="true" />
        )}
      </Button>
    </div>
  )
}

export default UpdateButton
