"use client"

import { clx } from "@medusajs/ui"
import { useParams, usePathname } from "next/navigation"

import ChevronDown from "@modules/common/icons/chevron-down"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { signout } from "@lib/data/customer"
import UserIcon from "../../../../../public/icons/user.svg"
import ProfileIcon from "../../../../../public/icons/profile.svg"
import SelectedProfileIcon from "../../../../../public/icons/selectedProfile.svg"
import AddressIcon from "../../../../../public/icons/address.svg"
import SelectedAddressIcon from "../../../../../public/icons/selected_address.svg"
import OrderIcon from "../../../../../public/icons/order.svg"
import SelectedOrderIcon from "../../../../../public/icons/selected_orders.svg"
import LogoutIcon from "../../../../../public/icons/logout.svg"
import { cn } from "src/utilities/ui"
import { DEFAULT_REGION } from "@lib/util/constant"

const getSelectedSection = (route: string) => {
  if (route === "/account/profile") return "profile"
  if (route === "/account/addresses") return "addresses"
  if (route === "/account/orders") return "orders"
  return null
}

const AccountNav = ({
  customer,
}: {
  customer: HttpTypes.StoreCustomer | null
}) => {
  const route = usePathname()

  const selectedSection = getSelectedSection(route)

  const handleLogout = async () => {
    await signout()
  }

  return (
    <div className="">
      <div className="lg:hidden flex flex-col" data-testid="mobile-account-nav">
        {route !== `/account` ? (
          <LocalizedClientLink
            href="/account"
            className="flex items-center text-small-regular py-2"
            data-testid="account-main-link"
          >
            <>
              <ChevronDown className="transform rotate-90" />
              <span>Account</span>
            </>
          </LocalizedClientLink>
        ) : (
          <div className="border border-black p-6">
            <div className="flex items-center gap-3 font-dm text-md font-medium mb-4">
              <UserIcon />
              {customer?.first_name} {customer?.last_name}
            </div>
            <div className="text-base-regular px-2">
              <ul>
                <li>
                  <LocalizedClientLink
                    href="/account/profile"
                    className={cn("flex items-center justify-between py-2", {
                      "text-secondary border-l-2 border-secondary":
                        selectedSection === "profile",
                    })}
                    data-testid="profile-link"
                  >
                    <>
                      <div className="flex items-center gap-x-2">
                        {selectedSection === "profile" ? (
                          <SelectedProfileIcon />
                        ) : (
                          <ProfileIcon size={20} />
                        )}
                        <span>Profile</span>
                      </div>
                    </>
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    href="/account/addresses"
                    className={cn("flex items-center justify-between py-2", {
                      "text-secondary border-l-2 border-secondary":
                        selectedSection === "addresses",
                    })}
                    data-testid="addresses-link"
                  >
                    <>
                      <div className="flex items-center gap-x-2">
                        {selectedSection === "addresses" ? (
                          <SelectedAddressIcon />
                        ) : (
                          <AddressIcon size={20} />
                        )}
                        <span>Addresses</span>
                      </div>
                    </>
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    href="/account/orders"
                    className={cn("flex items-center justify-between py-2", {
                      "text-secondary border-l-2 border-secondary":
                        selectedSection === "orders",
                    })}
                    data-testid="orders-link"
                  >
                    <div className="flex items-center gap-x-2">
                      {selectedSection === "orders" ? (
                        <SelectedOrderIcon />
                      ) : (
                        <OrderIcon size={20} />
                      )}
                      <span>Orders</span>
                    </div>
                  </LocalizedClientLink>
                </li>
                <li>
                  <button
                    type="button"
                    className="flex items-center justify-between py-2 w-full"
                    onClick={handleLogout}
                    data-testid="logout-button"
                  >
                    <div className="flex items-center gap-x-2">
                      <LogoutIcon />
                      <span>Log out</span>
                    </div>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
      <div className="h-screen hidden lg:block" data-testid="account-nav">
        <div>
          <div className="flex items-center gap-3 font-dm text-md font-medium mb-4">
            <UserIcon />
            {customer?.first_name} {customer?.last_name}
          </div>
          <div className="text-base-regular">
            <ul>
              <li>
                <LocalizedClientLink
                  href="/account/profile"
                  className={cn("flex items-center justify-between py-2 pl-2", {
                    "text-secondary border-l-2 border-secondary":
                      selectedSection === "profile",
                  })}
                  data-testid="profile-link"
                >
                  <>
                    <div className="flex items-center gap-x-2">
                      {selectedSection === "profile" ? (
                        <SelectedProfileIcon />
                      ) : (
                        <ProfileIcon size={20} />
                      )}
                      <span>Profile</span>
                    </div>
                  </>
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/account/addresses"
                  className={cn("flex items-center justify-between py-2 pl-2", {
                    "text-secondary border-l-2 border-secondary":
                      selectedSection === "addresses",
                  })}
                  data-testid="addresses-link"
                >
                  <>
                    <div className="flex items-center gap-x-2">
                      {selectedSection === "addresses" ? (
                        <SelectedAddressIcon />
                      ) : (
                        <AddressIcon size={20} />
                      )}
                      <span>Addresses</span>
                    </div>
                  </>
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/account/orders"
                  className={cn("flex items-center justify-between py-2 pl-2", {
                    "text-secondary border-l-2 border-secondary":
                      selectedSection === "orders",
                  })}
                  data-testid="orders-link"
                >
                  <div className="flex items-center gap-x-2">
                    {selectedSection === "orders" ? (
                      <SelectedOrderIcon />
                    ) : (
                      <OrderIcon size={20} />
                    )}
                    <span>Orders</span>
                  </div>
                </LocalizedClientLink>
              </li>
              <li>
                <button
                  type="button"
                  className="flex items-center justify-between py-2 w-full pl-2"
                  onClick={handleLogout}
                  data-testid="logout-button"
                >
                  <div className="flex items-center gap-x-2">
                    <LogoutIcon />
                    <span>Log out</span>
                  </div>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

type AccountNavLinkProps = {
  href: string
  route: string
  children: React.ReactNode
  "data-testid"?: string
}

const AccountNavLink = ({
  href,
  route,
  children,
  "data-testid": dataTestId,
}: AccountNavLinkProps) => {
  const countryCode = DEFAULT_REGION

  const active = route.split(countryCode)[1] === href
  return (
    <LocalizedClientLink
      href={href}
      className={clx("text-ui-fg-subtle hover:text-ui-fg-base", {
        "text-ui-fg-base font-semibold": active,
      })}
      data-testid={dataTestId}
    >
      {children}
    </LocalizedClientLink>
  )
}

export default AccountNav

// {route !== `/account` ? (
//   <LocalizedClientLink
//     href="/account"
//     className="flex items-center gap-x-2 text-small-regular py-2 lg:hidden"
//     data-testid="account-main-link"
//   >
//     <>
//       <ChevronDown className="transform rotate-90" />
//       <span>Account</span>
//     </>
//   </LocalizedClientLink>
// ) : (
//   <>
//     <div className="flex items-center gap-3 font-dm text-md font-medium mb-4">
//       <UserIcon />
//       {customer?.first_name} {customer?.last_name}
//     </div>
//     <div className="text-base-regular px-2">
//       <ul>
//         <li>
//           <LocalizedClientLink
//             href="/account/profile"
//             className={cn(
//               "flex items-center justify-between py-2 pl-2",
//               {
//                 "text-secondary border-l-2 border-secondary":
//                   selectedSection === "profile",
//               }
//             )}
//             data-testid="profile-link"
//           >
//             <>
//               <div className="flex items-center gap-x-2">
//                 {selectedSection === "profile" ? (
//                   <SelectedProfileIcon />
//                 ) : (
//                   <ProfileIcon size={20} />
//                 )}
//                 <span>Profile</span>
//               </div>
//             </>
//           </LocalizedClientLink>
//         </li>
//         <li>
//           <LocalizedClientLink
//             href="/account/addresses"
//             className={cn(
//               "flex items-center justify-between py-2 pl-2",
//               {
//                 "text-secondary border-l-2 border-secondary":
//                   selectedSection === "addresses",
//               }
//             )}
//             data-testid="addresses-link"
//           >
//             <>
//               <div className="flex items-center gap-x-2">
//                 {selectedSection === "addresses" ? (
//                   <SelectedAddressIcon />
//                 ) : (
//                   <AddressIcon size={20} />
//                 )}
//                 <span>Addresses</span>
//               </div>
//             </>
//           </LocalizedClientLink>
//         </li>
//         <li>
//           <LocalizedClientLink
//             href="/account/orders"
//             className={cn(
//               "flex items-center justify-between py-2 pl-2",
//               {
//                 "text-secondary border-l-2 border-secondary":
//                   selectedSection === "orders",
//               }
//             )}
//             data-testid="orders-link"
//           >
//             <div className="flex items-center gap-x-2">
//               {selectedSection === "orders" ? (
//                 <SelectedOrderIcon />
//               ) : (
//                 <OrderIcon size={20} />
//               )}
//               <span>Orders</span>
//             </div>
//           </LocalizedClientLink>
//         </li>
//         <li>
//           <button
//             type="button"
//             className="flex items-center justify-between py-2 w-full pl-2"
//             onClick={handleLogout}
//             data-testid="logout-button"
//           >
//             <div className="flex items-center gap-x-2">
//               <LogoutIcon />
//               <span>Log out</span>
//             </div>
//           </button>
//         </li>
//       </ul>
//     </div>
//   </>
// )}
