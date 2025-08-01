import React from "react"
import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"
import Link from "next/link"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  return (
    <div className="flex-1" data-testid="account-page">
      <div className="flex-1 px-container h-full bg-background-100 flex flex-col">
        <div className="flex flex-col gap-4 relative bg-white lg:flex-row flex-1 py-10">
          {customer && (
            <div className="lg:h-full lg:w-[22%] lg:p-6 lg:border lg:border-black">
              <AccountNav customer={customer} />
            </div>
          )}
          <div className="flex-1 lg:bg-background-100">{children}</div>
        </div>
      </div>
    </div>
  )
}

export default AccountLayout
