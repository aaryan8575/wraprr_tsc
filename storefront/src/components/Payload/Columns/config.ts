import type { Block } from "payload"
import { Flex } from "../Flex/config"
import { defaultBlocks } from "src/fields/defaultBlocks"
import { ColumnsGrid } from "../ColumnsGrid/config"

export const Columns: Block = {
  slug: "columns",
  interfaceName: "Columns",
  fields: [
    {
      name: "gap",
      type: "number",
      label: "Block Spacing (in px)",
      defaultValue: 4,
    },
    {
      type: "row",
      fields: [
        {
          name: "desktopPosition",
          label: "Desktop Position",
          type: "select",
          defaultValue: "start",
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
          defaultValue: "start",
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
          defaultValue: "center",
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
          name: "desktopVisibility",
          label: "Desktop Visibility",
          type: "select",
          defaultValue: "flex",
          options: [
            { label: "Hidden", value: "none" },
            { label: "Block", value: "flex" },
          ],
        },
        {
          name: "tabletVisibility",
          label: "Tablet Visibility",
          type: "select",
          defaultValue: "flex",
          options: [
            { label: "Hidden", value: "none" },
            { label: "Block", value: "flex" },
          ],
        },
        {
          name: "mobileVisibility",
          label: "Mobile Visibility",
          type: "select",
          defaultValue: "flex",
          options: [
            { label: "Hidden", value: "none" },
            { label: "Block", value: "flex" },
          ],
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "borderWidth",
          label: "borderWidth (in px)",
          defaultValue: 0,
          type: "number",
        },
        {
          name: "borderRadius",
          label: "borderRadius (in px)",
          defaultValue: 0,
          type: "number",
        },
        // {
        //   name: "borderColor",
        //   type: "text",
        //   label: "Border Color",
        //   admin: {
        //     components: {
        //       Field: {
        //         // path: "src/blocks/ColorPicker/index.tsx",
        //         path: "src/blocks/ColorPicker/colorPicker.tsx",
        //       },
        //     },
        //   },
        // },
        // {
        //   name: "backgroundColor",
        //   type: "text",
        //   label: "Background Color",
        //   admin: {
        //     components: {
        //       Field: {
        //         // path: "src/blocks/ColorPicker/index.tsx",
        //         path: "src/blocks/ColorPicker/colorPicker.tsx",
        //       },
        //     },
        //   },
        // },
      ],
    },

    {
      name: "divide",
      type: "select",
      label:
        "Divide (Will only apply when more then one child component is present)",
      defaultValue: "false",
      options: [
        { label: "Yes", value: "true" },
        { label: "No", value: "false" },
      ],
    },
    defaultBlocks({
      append: { blocks: [Flex] },
    }),
  ],
}
