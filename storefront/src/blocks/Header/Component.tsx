import { getCachedGlobal } from "src/utilities/getGlobals"
import DesktopNav from "./DesktopNav"
import MobileNav from "./MobileNav"
import { listCategories } from "@lib/data/categories"
import { getCustomer } from "@lib/data/customer"
import { StoreCustomer } from "@medusajs/types"
import { Button } from "src/components/ui/button"

const Header = async () => {
  const headerData = await getCachedGlobal("header", 1)()
  // const categories = await listCategories()
  // console.log({ categories })

  const customer = await getCustomer()

  return (
    <>
      <div>
        <DesktopNav
          headerData={headerData}
          customer={customer as StoreCustomer}
        />
      </div>
      {/* <div className="md:hidden">
        <MobileNav headerData={headerData} categories={categories} />
      </div> */}
    </>
  )
}

export default Header
