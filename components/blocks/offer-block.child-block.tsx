import React from "react";
import { twMerge } from "tailwind-merge";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";
import {
  buttonColorFields,
  sectionColorFields,
  textColorSelect,
} from "@/app/(admin)/editor/fields/color-fields.fields";
import { layoutFields } from "@/app/(admin)/editor/fields/layout.fields";
import { Button } from "@/components/blocks/components/Button";
import Link from "next/link";
import { ResponsiveField } from "@/app/(admin)/editor/fields/utils/responsive-field.utils";

export const ChildBlockOfferV1 = {
  label: "Offer Child Block (v1)",
  fields: {
    paddingX: layoutFields.paddingX,
    paddingY: layoutFields.paddingY,
    headingText: {
      type: "text",
      label: "Heading",
    },
    headingColor: {
      ...textColorSelect,
    },
    ...sectionColorFields,
    buttonText: {
      type: "text",
      label: "Button Text",
      defaultValue: "Button Text",
    },
    ...buttonColorFields,
    href: {
      type: "text",
      label: "Button Link",
    },
    itemHeight: {
      type: "text",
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
    borderColor: {
      type: "radio",
      label: "Border Color",
      options: [
        { label: "None", value: "border-none" },
        { label: "Primary", value: "border-primary" },
        { label: "Secondary", value: "border-secondary" },
        { label: "Tertiary", value: "border-tertiary" },
        { label: "Neutral", value: "border-neutral" },
        { label: "Dark", value: "border-black-1" },
        { label: "Grey", value: "border-neutral-700" },
        { label: "Reset", value: "" },
      ],
    },
  },
  defaultProps: {
    buttonSize: "md",
    borderColor: "border-none",
  },
  render: (props: any) => {
    const defaultStyles = "offer-block-child h-full relative overflow-hidden";

    const containerClasses = twMerge(
      defaultStyles,
      props.backgroundColor,
      parseResponsiveTailwindValue(props.justifyContent),
      parseResponsiveTailwindValue(props.align),
      parseResponsiveTailwindValue(props.alignContent),
      parseResponsiveTailwindValue(props.height),
      parseResponsiveTailwindValue(props.borderPosition),
      props.borderColor,
      parseResponsiveTailwindValue(props.paddingX),
      parseResponsiveTailwindValue(props.paddingY),
    );

    const buttonClasses = twMerge(
      "my-4 font-button text-white bg-secondary hover:bg-secondary-hover-dark",
      props.buttonColor,
      props.buttonTextColor,
      props.buttonBorderColor,
    );

    const colorPalette = props.buttonColorPalette;

    const itemProps = {
      height: props.itemHeight,
      className: "offer-item-child__item w-full",
    };

    return (
      <section className={containerClasses}>
        <>
          <div
            className={twMerge(
              "border-t w-full py-2 md:hidden",
              props.borderColor,
            )}
          ></div>
          <div
            className={twMerge(
              "border-l hidden absolute left-0 border-neutral-600 h-1/3 px-2 top-[50%] translate-y-[-50%] md:block",
              props.borderColor,
            )}
          ></div>
        </>
        <div
          className={twMerge(
            props.contentBackgroundColor,
            "offer-block-child__container h-full flex flex-col items-center justify-center gap-4",
          )}
        >
          {props.subheadingText && (
            <h3
              className={twMerge(
                "heading pl-4 font-header text-4xl text-center leading-none relative z-[99] py-4",
                props.headingColor,
              )}
            >
              {props.subheadingText}
            </h3>
          )}
          {props.headingText && (
            <h2
              className={twMerge(
                "heading pl-4 font-header text-4xl text-center leading-none relative z-[99] py-4",
                props.headingColor,
              )}
            >
              {props.headingText}
            </h2>
          )}
          <div {...itemProps}>
            {props.puck.renderDropZone({
              zone: "offer-child-block",
            })}
          </div>
          {props.buttonText && (
            <Link href={props.href ?? "/"}>
              <Button
                className={buttonClasses}
                // _hover={{
                //   bg: `${colorPalette}.hover-dark`,
                //   color: "white",
                // }}
                // size={props.buttonSize}
                colorPalette={colorPalette}
                // variant={buttonVariant}
              >
                {props.buttonText}
              </Button>
            </Link>
          )}
        </div>
      </section>
    );
  },
};
