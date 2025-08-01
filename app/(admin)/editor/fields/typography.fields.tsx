import { ResponsiveField } from "@/app/(admin)/editor/fields/utils/responsive-field.utils";

const colorPalette = [
  { label: "Red", value: "text-red-500" },
  { label: "Blue", value: "text-blue-500" },
  { label: "Green", value: "text-green-500" },
  { label: "Yellow", value: "text-yellow-500" },
  { label: "Purple", value: "text-purple-500" },
  { label: "White default", value: "text-white-1" },
  { label: "Off-white ", value: "text-white-2" },
];

export const typographyFields = {
  headingLevel: {
    type: "radio",
    options: [
      { label: "H1", value: "h1" },
      { label: "H2", value: "h2" },
      { label: "H3", value: "h3" },
      { label: "H4", value: "h4" },
    ],
  },
  font: {
    type: "radio",
    defaultValue: "font-header",
    options: [
      { label: "inter", value: "font-inter" },
      { label: "raleway", value: "font-raleway" },
      { label: "safira", value: "font-safira" },
      { label: "header h1", value: "font-header" },
      { label: "body", value: "font-body" },
    ],
  },
  textAlign: {
    type: "custom",
    label: "Label Example",
    options: [
      { label: "Left", value: "text-left" },
      { label: "Center", value: "text-center" },
      { label: "Right", value: "text-right" },
    ],
    defaultValue: {
      default: "text-left",
      sm: "text-center",
      md: "text-right",
      lg: "text-left",
      xl: "text-center",
    },
    render: ResponsiveField,
  },
  fontSize: {
    type: "custom",
    options: [
      { label: "Small (1em)", value: "text-sm" },
      { label: "Normal (1.5em)", value: "text-base" },
      { label: "Large (2em)", value: "text-lg" },
      { label: "Extra Large (3em)", value: "text-3xl" },
      { label: "Large (3em)", value: "text-3xl" },
      { label: "4XXL (4em)", value: "text-4xl" },
      { label: "5XXL (5em)", value: "text-5xl" },
      { label: "6XXL (6em)", value: "text-6xl" },
      { label: "7XXL (7em)", value: "text-7xl" },
      { label: "8XXL (8em)", value: "text-8xl" },
      { label: "9XXL (9em)", value: "text-9xl" },
    ],
    render: ResponsiveField,
  },
  padding: {
    type: "radio",
    options: [
      { label: "None", value: "p-0" },
      { label: "Small", value: "p-2" },
      { label: "Medium", value: "p-4" },
      { label: "Large", value: "p-8" },
    ],
    render: ResponsiveField,
  },
  margin: {
    type: "radio",
    options: [
      { label: "None", value: "m-0" },
      { label: "Small", value: "m-2" },
      { label: "Medium", value: "m-4" },
      { label: "Large", value: "m-8" },
    ],
    render: ResponsiveField,
  },
  italic: {
    type: "radio",
    label: "Italic",
    options: [
      { label: "No", value: "normal" },
      { label: "Yes", value: "italic" },
    ],
    render: ResponsiveField,
  },
  shadow: {
    type: "radio",
    options: [
      { label: "None", value: "" },
      { label: "Small", value: "text-shadow-sm" },
      { label: "Medium", value: "text-shadow" },
      { label: "Large", value: "text-shadow-lg" },
    ],
    render: ResponsiveField,
  },
  color: {
    type: "radio",
    options: colorPalette,
  },
  customColor: {
    type: "text",
    label: "Custom Color (e.g., #FF5733)",
  },
  background: {
    type: "radio",
    options: [
      { label: "None", value: "bg-none" },
      { label: "Red", value: "bg-red-500" },
      { label: "Blue", value: "bg-blue-500" },
      { label: "Green", value: "bg-green-500" },
      { label: "Yellow", value: "bg-yellow-500" },
      { label: "Purple", value: "bg-purple-500" },
    ],
    render: ResponsiveField,
  },
  border: {
    type: "radio",
    options: [
      { label: "None", value: "border-none" },
      { label: "Thin", value: "border border-solid border-2" },
      { label: "Thick", value: "border border-solid border-4" },
      { label: "Dashed", value: "border border-dashed border-2" },
    ],
    render: ResponsiveField,
  },
};
