import type { Block } from "payload"
import { Flex } from "../Flex/config"
import { defaultBlocks } from "src/fields/defaultBlocks"
import { Archive } from "src/blocks/ArchiveBlock/config"
import { MediaBlock } from "src/blocks/MediaBlock/config"
import { FormBlock } from "src/blocks/Form/config"
import { RichTextBlock } from "../RichTextBlock/config"

export const ColumnsGrid: Block = {
  slug: "columnsGrid",
  interfaceName: "Columns Grid",
  fields: [
    {
      name: "noOfColumns",
      label: "Number of Columns.",
      type: "number",
      required: true,
    },
    {
      name: "gap",
      type: "number",
      label: "Block Spacing (in px)",
      defaultValue: 8,
    },
    // {
    //   type: "row",
    //   fields: [
    //     {
    //       name: "desktopPosition",
    //       label: "Desktop Position",
    //       type: "select",
    //       defaultValue: "start",
    //       options: [
    //         { label: "Left", value: "start" },
    //         { label: "Center", value: "center" },
    //         { label: "Right", value: "end" },
    //         { label: "Justify", value: "justify" },
    //       ],
    //     },
    //     {
    //       name: "tabletPosition",
    //       label: "Tablet Position",
    //       type: "select",
    //       defaultValue: "start",
    //       options: [
    //         { label: "Left", value: "start" },
    //         { label: "Center", value: "center" },
    //         { label: "Right", value: "end" },
    //         { label: "Justify", value: "justify" },
    //       ],
    //     },
    //     {
    //       name: "mobilePosition",
    //       label: "Mobile Position",
    //       type: "select",
    //       defaultValue: "center",
    //       options: [
    //         { label: "Left", value: "start" },
    //         { label: "Center", value: "center" },
    //         { label: "Right", value: "end" },
    //         { label: "Justify", value: "justify" },
    //       ],
    //     },
    //   ],
    // },
    // {
    //   type: "row",
    //   fields: [
    //     {
    //       name: "desktopVisibility",
    //       label: "Desktop Visibility",
    //       type: "select",
    //       defaultValue: "flex",
    //       options: [
    //         { label: "Hidden", value: "none" },
    //         { label: "Block", value: "flex" },
    //       ],
    //     },
    //     {
    //       name: "tabletVisibility",
    //       label: "Tablet Visibility",
    //       type: "select",
    //       defaultValue: "flex",
    //       options: [
    //         { label: "Hidden", value: "none" },
    //         { label: "Block", value: "flex" },
    //       ],
    //     },
    //     {
    //       name: "mobileVisibility",
    //       label: "Mobile Visibility",
    //       type: "select",
    //       defaultValue: "flex",
    //       options: [
    //         { label: "Hidden", value: "none" },
    //         { label: "Block", value: "flex" },
    //       ],
    //     },
    //   ],
    // },
    {
      type: "row",
      fields: [
        { name: "asSection", type: "checkbox", defaultValue: false },
        {
          name: "isBorder",
          type: "checkbox",
          label: "Is Bordered",
        },
      ],
    },
    {
      name: "children",
      label: "Children",
      type: "blocks",
      blocks: [Archive, MediaBlock, FormBlock, RichTextBlock],
    },
  ],
}
