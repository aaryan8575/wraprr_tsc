import React from "react"
import {
  Table,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "src/components/ui/table"

const specifications = [
  {
    label: "Sustainability",
    value: "Recycled, Recyclable, Reusable, Compostable",
  },
  { label: "Material", value: "Kraft Paper" },
  { label: "Grammage", value: "93gsm (63 lb/#63)" },
  { label: "Certification", value: "FSC–Certified" },
  { label: "Color", value: "Natural Kraft" },
  { label: "Color Options", value: "1 Color, Full Color (CMYK)" },
  { label: "Ink Type", value: "Water-based foodsafe ink" },
  { label: "Print Process", value: "Digital Printing" },
  { label: "Finish", value: "Matte (Uncoated)" },
  { label: "Print Area", value: "Partial (Front only)" },
]

const ProductSpecifications = () => {
  return (
    <section className="content-container max-w-xl p-6">
      <h2 className="text-xl font-medium text-center mb-6">
        Paper Shopping Bag Specifications
      </h2>
      <Table>
        <TableBody className="border border-black">
          {specifications.map((spec) => (
            <TableRow key={spec.label}>
              <TableHead className="w-1/2 text-primary font-semibold">
                {spec.label}
              </TableHead>
              <TableCell>{spec.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  )
}

export default ProductSpecifications
