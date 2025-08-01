// Updated HeadingBlock configuration
import React from "react";
import { twMerge } from "tailwind-merge";
import { typographyFields } from "@/app/(admin)/editor/fields/typography.fields";

export const HeadingBlock = {
  fields: {
    text: {
      type: "text",
    },
    ...typographyFields,
  },
  defaultProps: {
    text: "Heading",
    headingLevel: "h1",
    padding: "py-4",
    margin: "mb-4",
    fontSize: "text-4xl",
    italic: "italic",
    color: "text-black",
    customColor: "",
    background: "",
    textAlign: "",
    border: "",
  },
  render: (props: any) => {
    const headingTag = props.headingLevel;

    const textAlignClasses = Object.entries(props.textAlign)
      .map(([breakpoint, value]) => {
        if (breakpoint === "default") {
          return `${value}`;
        }

        return `${breakpoint}:${value}`;
      })
      .join(" ");

    const headingClasses = twMerge(
      props.padding,
      props.marginY,
      props.fontSize,
      props.italic,
      props.color,
      props.background,
      props.border,
      props.headingLevel,
      textAlignClasses,
      props.font,
      props.shadow,
    );

    const inlineStyles = props.customColor ? { color: props.customColor } : {};

    return React.createElement(
      headingTag,
      { className: headingClasses, style: inlineStyles },
      props.text,
    );
  },
};
