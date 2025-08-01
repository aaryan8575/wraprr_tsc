import type { Field, Block } from "payload"

export const name: Field = {
  name: "name",
  type: "text",
  label: "Name",
  required: true,
}

export const label: Field = {
  name: "label",
  type: "text",
  label: "Label",
  localized: true,
}

export const width: Field = {
  name: "width",
  type: "number",
  label: "Field Width (percentage)",
}

export const placeholder: Field = {
  name: "placeholder",
  type: "text",
  label: "Placeholder",
}

export const Text: Block = {
  slug: "text",
  labels: {
    singular: "Text",
    plural: "Text Fields",
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...width,
          admin: {
            width: "50%",
          },
        },
        {
          name: "defaultValue",
          label: "Default Value",
          type: "text",
          localized: true,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...placeholder,
          admin: {
            width: "50%",
          },
        },
        {
          name: "draft",
          type: "checkbox",
          label: "Draft Field?",
        },
      ],
    },
  ],
}

export const Radio: Block = {
  slug: "radio",
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...width,
          admin: {
            width: "50%",
          },
        },
        {
          name: "defaultValue",
          type: "text",
          admin: {
            width: "50%",
          },
          label: "Default Value",
          localized: true,
        },
      ],
    },

    {
      name: "draft",
      type: "checkbox",
      label: "Draft Field?",
    },

    {
      name: "options",
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "label",
              type: "text",
              admin: {
                width: "50%",
              },
              label: "Label",
              localized: true,
              required: true,
            },
            {
              name: "value",
              type: "text",
              admin: {
                width: "50%",
              },
              label: "Value",
              required: true,
            },
          ],
        },
      ],
      label: "Radio Attribute Options",
      labels: {
        plural: "Options",
        singular: "Option",
      },
    },
  ],
  labels: {
    plural: "Radio Fields",
    singular: "Radio",
  },
}

export const Select: Block = {
  slug: "select",
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...width,
          admin: {
            width: "50%",
          },
        },
        {
          name: "defaultValue",
          type: "text",
          admin: {
            width: "50%",
          },
          label: "Default Value",
          localized: true,
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...placeholder,
          admin: {
            width: "50%",
          },
        },
        {
          name: "draft",
          type: "checkbox",
          label: "Draft Field?",
        },
      ],
    },
    {
      name: "options",
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "label",
              type: "text",
              admin: {
                width: "50%",
              },
              label: "Label",
              localized: true,
              required: true,
            },
            {
              name: "value",
              type: "text",
              admin: {
                width: "50%",
              },
              label: "Value",
              required: true,
            },
          ],
        },
      ],
      label: "Select Attribute Options",
      labels: {
        plural: "Options",
        singular: "Option",
      },
    },
  ],
  labels: {
    plural: "Select Fields",
    singular: "Select",
  },
}

export const TextArea: Block = {
  slug: "textarea",
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...width,
          admin: {
            width: "50%",
          },
        },
        {
          name: "defaultValue",
          type: "text",
          admin: {
            width: "50%",
          },
          label: "Default Value",
          localized: true,
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...placeholder,
          admin: {
            width: "50%",
          },
        },
        {
          name: "draft",
          type: "checkbox",
          label: "Draft Field?",
        },
      ],
    },
  ],
  labels: {
    plural: "Text Area Fields",
    singular: "Text Area",
  },
}

export const Number: Block = {
  slug: "number",
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...width,
          admin: {
            width: "50%",
          },
        },
        {
          name: "defaultValue",
          type: "number",
          admin: {
            width: "50%",
          },
          label: "Default Value",
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...placeholder,
          admin: {
            width: "50%",
          },
        },
        {
          name: "draft",
          type: "checkbox",
          label: "Draft Field?",
        },
      ],
    },
  ],
  labels: {
    plural: "Number Fields",
    singular: "Number",
  },
}

export const Email: Block = {
  slug: "email",
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...width,
          admin: {
            width: "50%",
          },
        },
        {
          ...placeholder,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      name: "draft",
      type: "checkbox",
      label: "Draft Field?",
    },
  ],
  labels: {
    plural: "Email Fields",
    singular: "Email",
  },
}

export const Checkbox: Block = {
  slug: "checkbox",
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...width,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "defaultValue",
          type: "checkbox",
          label: "Default Value",
        },
        {
          name: "draft",
          type: "checkbox",
          label: "Draft Field?",
        },
      ],
    },
  ],
  labels: {
    plural: "Checkbox Fields",
    singular: "Checkbox",
  },
}

export const State: Block = {
  slug: "state",
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...placeholder,
          admin: {
            width: "50%",
          },
        },
        {
          name: "draft",
          type: "checkbox",
          label: "Draft Field?",
        },
      ],
    },
    width,
  ],
  labels: {
    plural: "State Fields",
    singular: "State",
  },
}

export const Country: Block = {
  slug: "country",
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...placeholder,
          admin: {
            width: "50%",
          },
        },
        {
          name: "draft",
          type: "checkbox",
          label: "Draft Field?",
        },
      ],
    },
    width,
  ],
  labels: {
    plural: "Country Fields",
    singular: "Country",
  },
}

export const Message: Block = {
  slug: "message",
  fields: [
    {
      name: "message",
      type: "richText",
      localized: true,
    },
    {
      type: "row",
      fields: [
        {
          ...placeholder,
          admin: {
            width: "50%",
          },
        },
        {
          name: "draft",
          type: "checkbox",
          label: "Draft Field?",
        },
      ],
    },
  ],
  labels: {
    plural: "Message Blocks",
    singular: "Message",
  },
}

export const Date: Block = {
  slug: "date",
  fields: [
    {
      type: "row",
      fields: [
        {
          ...name,
          admin: {
            width: "50%",
          },
        },
        {
          ...label,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          ...width,
          admin: {
            width: "50%",
          },
        },
        {
          ...placeholder,
          admin: {
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "defaultValue",
          type: "date",
          label: "Default Value",
        },
        {
          name: "draft",
          type: "checkbox",
          label: "Draft Field?",
        },
      ],
    },
  ],
  labels: {
    plural: "Date Fields",
    singular: "Date",
  },
}
