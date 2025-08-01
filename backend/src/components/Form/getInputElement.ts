import { Input, Textarea, Checkbox } from "@medusajs/ui";
import CustomToggleButton from "./CustomToggleButton";
import ImageUpload from "./ImageUpload";
import CustomSelect from "./CustomSelect";
import CustomColorField from "./CustomColorField";

type InputElementType = React.ComponentType<any>;

const getInputElement = (type: string): InputElementType => {
  switch (type) {
    case "input":
      return Input;
    case "textarea":
      return Textarea;
    case "checkbox":
      return Checkbox;
    case "toggle":
      return CustomToggleButton;
    case "select":
      return CustomSelect;
    case "image-upload":
      return ImageUpload;
    case "color-picker":
      return CustomColorField;
    default:
      return Input;
  }
};

export default getInputElement;
