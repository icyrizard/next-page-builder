import { ResponsiveField } from "@/app/(admin)/editor/fields/utils/responsive-field.utils";

const tailwindColors = [
  "bg-transparent",
  "bg-primary",
  "bg-secondary",
  "bg-secondary-light",
  "bg-muddy-waters",
  "bg-orange-roughy",
  "bg-tussock",
  "bg-aths-special",
  "bg-content",
  "bg-black-1",
  "bg-black-2",
  "bg-white-1",
  "bg-white-2",
  "bg-grey-1",
  "bg-grey-2",
  "bg-neutral-50",
  "bg-neutral-100",
];

const tailWindTextColors = [
  "text-primary",
  "text-secondary",
  "text-secondary-light",
  "text-muddy-waters",
  "text-orange-roughy",
  "text-aths-special",
  "text-tussock",
  "text-body",
  "text-content",
  "text-black-1",
  "text-black-2",
  "text-white-1",
  "text-white-2",
  "text-grey-1",
  "text-grey-2",
  "text-neutral-50",
  "text-neutral-100",
];

const borderColors = [
  "border-primary",
  "border-secondary",
  "border-secondary-light",
  "border-muddy-waters",
  "border-tussock",
  "border-aths-special",
  "border-content",
  "border-black-1",
  "border-black-2",
  "border-white-1",
  "border-white-2",
  "border-grey-1",
  "border-grey-2",
  "border-neutral-50",
  "border-neutral-100",
];

export const buttonColorFields = {
  buttonColorPalette: {
    type: "radio",
    label: "Button Color Palette",
    defaultValue: "primary",
    options: [
      { label: "Primary", value: "primary" },
      { label: "Secondary", value: "secondary" },
      { label: "Tertiary", value: "tertiary" },
    ],
  },
  buttonVariant: {
    type: "radio",
    label: "Button Variant",
    options: [
      { label: "Solid", value: "solid" },
      { label: "Outline", value: "outline" },
      { label: "Ghost", value: "ghost" },
      { Label: "Surface", value: "surface" },
      { Label: "Plain", value: "plain" },
    ],
  },
  buttonSize: {
    type: "radio",
    label: "Button Size",
    options: [
      { label: "XSmall", value: "xs" },
      { label: "Small", value: "sm" },
      { label: "Medium", value: "md" },
      { label: "Large", value: "lg" },
      { label: "XLarge", value: "xl" },
    ],
  },
};

export const borderFields = {
  borderColor: {
    type: "radio",
    label: "Border Color",
    options: borderColors.map((color) => ({
      label: color,
      value: `${color}`,
    })),
  },
  borderPosition: {
    type: "custom",
    label: "Border Position",
    options: [
      { label: "None", value: "border-none" },
      { label: "Top", value: "border-t" },
      { label: "Bottom", value: "border-b" },
      { label: "Left", value: "border-l" },
      { label: "Right", value: "border-r" },
      { label: "All", value: "border" },
      { label: "Reset", value: "" },
    ],
    render: ResponsiveField,
  },
};

export const textColorSelect = {
  type: "select",
  defaultValue: "text-body",
  options: tailWindTextColors.map((color) => ({
    label: color,
    value: `${color}`,
  })),
};

export const defaultBackgroundColors = [
  ...tailwindColors.map((color) => ({
    label: color,
    value: `${color}`,
  })),
];

export const sectionColorFields = {
  backgroundColor: {
    type: "select",
    label: "Background Color",
    options: defaultBackgroundColors,
  },
  contentBackgroundColor: {
    type: "select",
    label: "Content Background Color",
    options: defaultBackgroundColors,
  },
};
