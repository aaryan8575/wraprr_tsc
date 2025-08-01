import { Block, Field } from "payload"
import { Archive } from "src/blocks/ArchiveBlock/config"
import { CallToAction } from "src/blocks/CallToAction/config"
import { Content } from "src/blocks/Content/config"
import { FormBlock } from "src/blocks/Form/config"
import { MediaBlock } from "src/blocks/MediaBlock/config"
import { RichTextBlock } from "src/components/Payload/RichTextBlock/config"
import deepMerge from "src/utilities/deepMerge"

type PropsTypes = {
  overrides?: Partial<Field> | null
  append?: {
    blocks?: Block[] | null
  } | null
}
export const defaultBlocks = (props: PropsTypes = {}) => {
  const fields: Field = {
    name: "children",
    label: "Children",
    type: "blocks",
    blocks: [
      Archive,
      CallToAction,
      Content,
      MediaBlock,
      FormBlock,
      RichTextBlock,
      ...(props?.append?.blocks ? props?.append?.blocks : []),
    ],
  }

  return deepMerge(fields, props?.overrides)
}
