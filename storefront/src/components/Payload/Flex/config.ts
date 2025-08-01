import type { Block } from "payload"

import { defaultBlocks } from "src/fields/defaultBlocks"

export const Flex: Block = {
  slug: "flex",
  interfaceName: "Flex",
  fields: [
    {
      name: "gap",
      type: "number",
      label: "Block Spacing (in px)",
      defaultValue: 4,
    },
    {
      name: "flexWrap",
      type: "checkbox",
      label: "do you want to wrap blocks ?",
      defaultValue: true,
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
            { label: "SpaceBetween", value: "space-between" },
            { label: "SpaceAround", value: "space-around" },
            { label: "SpaceEvenly", value: "space-evenly" },
            { label: "Stretch", value: "stretch" },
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
            { label: "SpaceBetween", value: "space-between" },
            { label: "SpaceAround", value: "space-around" },
            { label: "SpaceEvenly", value: "space-evenly" },
            { label: "Stretch", value: "stretch" },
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
            { label: "SpaceBetween", value: "space-between" },
            { label: "SpaceAround", value: "space-around" },
            { label: "SpaceEvenly", value: "space-evenly" },
            { label: "Stretch", value: "stretch" },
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
      name: "divide",
      label:
        "Divide (Will only apply when more then one child component is present)",
      type: "select",
      defaultValue: "false",
      options: [
        { label: "Yes", value: "true" },
        { label: "No", value: "false" },
      ],
    },
    defaultBlocks(),
  ],
}
