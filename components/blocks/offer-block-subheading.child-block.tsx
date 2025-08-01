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

export const ChildBlockSubHeading = {
  label: "Offer Child Subheading Block",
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
    subheadingText: {
      type: "text",
      label: "Subheading",
    },
    sectionLink: {
      type: "text",
      label: "Section Link",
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
    const defaultStyles =
      "offer-block-child-subheading h-full relative overflow-hidden";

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
      "hover:opacity-80",
      "cursor-pointer",
    );

    const buttonClasses = twMerge(
      "my-4 font-button text-white",
      props.buttonColor,
      props.buttonTextColor,
      props.buttonBorderColor,
    );

    const colorPalette = props.buttonColorPalette;

    const itemProps = {
      height: props.itemHeight,
      className: "offer-block-child-subheading__item w-full h-[300px]",
    };

    const sectionId = props.sectionLink
      ? `${props.sectionLink.replace("#", "")}-offer`
      : "";

    const sectionLink = props.sectionLink
      ? `?s=${sectionId}${props.sectionLink}`
      : "/";

    return (
      <section id={sectionId} className={containerClasses}>
        <Link
          href={sectionLink}
          id="offer-block"
          className="offer-block-child__link"
        >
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
          <div
            className={twMerge(
              props.contentBackgroundColor,
              "offer-block-child__container h-full",
            )}
          >
            <div className="flex flex-col justify-center">
              <div>
                {props.subheadingText && (
                  <h3
                    className={twMerge(
                      "sub-heading font-raleway text-base leading-none font-light relative m-0",
                      props.headingColor,
                    )}
                  >
                    {props.subheadingText}
                  </h3>
                )}
                {props.headingText && (
                  <h2
                    className={twMerge(
                      "heading font-header text-4xl sm:text-2xl lg:text-3xl mt-2 leading-none relative" +
                        " flex items-end translate-y-[9px] z-[1] text-shadow",
                      props.headingColor,
                    )}
                  >
                    {props.headingText}
                  </h2>
                )}
              </div>
              <div {...itemProps}>
                {props.puck.renderDropZone({
                  zone: "offer-child-block",
                  className: "offer-child-block w-full h-full relative",
                })}
              </div>
            </div>
            {props.buttonText && (
              <Link href={props.href ?? "/"}>
                <Button className={buttonClasses} colorPalette={colorPalette}>
                  {props.buttonText}
                </Button>
              </Link>
            )}
          </div>
        </Link>
      </section>
    );
  },
};
