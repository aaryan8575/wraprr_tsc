import type { Block } from "payload"
import { CallToAction } from "src/blocks/CallToAction/config"
import { defaultBlocks } from "src/fields/defaultBlocks"
import { Flex } from "../Payload/Flex/config"
import { Columns } from "../Payload/Columns/config"
import { ContactBlock } from "src/blocks/ContactBlock/config"
import { AboutUsBlock } from "../Payload/AboutUsBlock/config"
import { ColumnsGrid } from "../Payload/ColumnsGrid/config"

export const Grid: Block = {
  slug: "grid",
  fields: [
    {
      name: "gridSection",
      type: "select",
      defaultValue: "false",
      options: [
        { label: "true", value: "true" },
        { label: "false", value: "false" },
      ],
    },
    {
      name: "isBorder",
      type: "checkbox",
      label: "Apply border",
    },
    {
      type: "row",
      fields: [
        {
          name: "desktopGrid",
          label: "Desktop Columns",
          type: "select",
          defaultValue: "4",
          options: [
            { label: "1", value: "1" },
            { label: "2", value: "2" },
            { label: "3", value: "3" },
            { label: "4", value: "4" },
            { label: "6", value: "6" },
          ],
          required: true,
        },
        {
          name: "tabletGrid",
          label: "Tablet Columns",
          type: "select",
          defaultValue: "2",
          options: [
            { label: "1", value: "1" },
            { label: "2", value: "2" },
            { label: "3", value: "3" },
            { label: "4", value: "4" },
          ],
          required: true,
        },
        {
          name: "mobileGrid",
          label: "Mobile Columns",
          type: "select",
          defaultValue: "1",
          options: [
            { label: "1", value: "1" },
            { label: "2", value: "2" },
            { label: "3", value: "3" },
            { label: "4", value: "4" },
          ],
          required: true,
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "desktopPosition",
          label: "Desktop Position",
          type: "select",
          defaultValue: "justify",
          options: [
            { label: "Left", value: "start" },
            { label: "Center", value: "center" },
            { label: "Right", value: "end" },
            { label: "Justify", value: "justify" },
          ],
        },
        {
          name: "tabletPosition",
          label: "Tablet Position",
          type: "select",
          defaultValue: "justify",
          options: [
            { label: "Left", value: "start" },
            { label: "Center", value: "center" },
            { label: "Right", value: "end" },
            { label: "Justify", value: "justify" },
          ],
        },
        {
          name: "mobilePosition",
          label: "Mobile Position",
          type: "select",
          defaultValue: "justify",
          options: [
            { label: "Left", value: "start" },
            { label: "Center", value: "center" },
            { label: "Right", value: "end" },
            { label: "Justify", value: "justify" },
          ],
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "desktopLegibility",
          label: "Desktop Legibility",
          type: "select",
          defaultValue: "grid",
          options: [
            { label: "Grid", value: "grid" },
            { label: "Hidden", value: "none" },
          ],
        },
        {
          name: "tabletLegibility",
          label: "Tablet Legibility",
          type: "select",
          defaultValue: "grid",
          options: [
            { label: "Grid", value: "grid" },
            { label: "Hidden", value: "none" },
          ],
        },
        {
          name: "mobileLegibility",
          label: "Mobile Legibility",
          type: "select",
          defaultValue: "grid",
          options: [
            { label: "Grid", value: "grid" },
            { label: "Hidden", value: "none" },
          ],
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "maxWidth",
          label: "Maximum Width (in px)",
          defaultValue: 0,
          type: "number",
        },
        {
          name: "gap",
          label: "Gap (in px)",
          type: "text",
          defaultValue: "4",
        },
      ],
    },
    defaultBlocks({
      append: {
        blocks: [Flex, Columns, ContactBlock, ColumnsGrid, AboutUsBlock],
      },
    }),
  ],
  interfaceName: "GridBlock",
}
