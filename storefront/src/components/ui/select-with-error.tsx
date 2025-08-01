"use client"

import { useId } from "react"
import { Label } from "./label"
import { SelectNative } from "./select-native"

interface SelectWithErrorProps {
  label?: string
  options: { value: string; label: string }[]
  value?: string
  onChange?: (value: string) => void
  error?: string
  placeholder?: string
  disabled?: boolean
  className?: string
}

export default function SelectWithError({
  label = "Select with error (native)",
  options,
  value,
  onChange,
  error,
  placeholder = "Select an option",
  disabled = false,
  className = "",
}: SelectWithErrorProps) {
  const id = useId()

  return (
    <div className={`space-y-2 ${className}`}>
      <Label htmlFor={id}>{label}</Label>
      <SelectNative
        id={id}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
        className={error ? "border-destructive" : ""}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </SelectNative>
      {error && (
        <p
          className="text-destructive mt-2 text-xs"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  )
}
