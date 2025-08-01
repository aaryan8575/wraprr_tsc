"use client"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function ClientRedirect() {
  const router = useRouter()

  useEffect(() => {
    // You can adjust the width threshold as needed (e.g., 1024 for desktop)
    if (window.innerWidth >= 1024) {
      router.replace("/account/profile")
    }
  }, [router])

  return null
}
