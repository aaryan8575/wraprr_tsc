import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"
import CartItem from "../components/CartItem"

type ItemsTemplateProps = {
  items?: HttpTypes.StoreCartLineItem[]
}

const ItemsTemplate = ({ items }: ItemsTemplateProps) => {
  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-heading3 font-medium font-caslon mb-4">Cart</h1>
      <div className="w-full border border-black">
        {/* Header Row */}
        <div className="grid grid-cols-[1fr_1fr_1fr] sm:grid-cols-[50%_1fr_1fr] gap-4 w-full border-b border-black text-sm font-medium py-2 px-2 sm:px-4">
          <div className=" text-gray/70">Item</div>
          <div className=" text-center text-gray/70">Quantity</div>
          <div className=" text-right text-gray/70">Total</div>
        </div>
        {/* Items */}
        <div className="flex flex-col py-8 px-2 sm:px-4 gap-6 sm:gap-10">
          {items
            ? items
                .sort((a, b) => {
                  return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                })
                .map((item) => {
                  return <CartItem key={item.id} item={item} />
                })
            : repeat(1).map((i) => (
                <div key={i} className="flex w-full items-stretch">
                  <div className="flex-1 py-4">
                    <SkeletonLineItem />
                  </div>
                </div>
              ))}
        </div>
      </div>
    </div>
  )
}

export default ItemsTemplate

// <Table className="border w-full">
//       <Table.Header>
//         <Table.Row className="text-ui-fg-subtle txt-medium-plus">
//           <Table.HeaderCell className="!pl-0">Item</Table.HeaderCell>
//           <Table.HeaderCell></Table.HeaderCell>
//           <Table.HeaderCell>Quantity</Table.HeaderCell>
//           <Table.HeaderCell className="!pr-0 text-right">
//             Total
//           </Table.HeaderCell>
//         </Table.Row>
//       </Table.Header>
//       <Table.Body>
//         {items
//           ? items
//               .sort((a, b) => {
//                 return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
//               })
//               .map((item) => {
//                 return <Item key={item.id} item={item} />
//               })
//           : repeat(1).map((i) => {
//               return <SkeletonLineItem key={i} />
//             })}
//       </Table.Body>
//     </Table>
