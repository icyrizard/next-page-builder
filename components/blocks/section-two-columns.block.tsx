// Updated HeadingBlock configuration
import React from "react";
import { twMerge } from "tailwind-merge";
import { layoutFields } from "@/app/(admin)/editor/fields/layout.fields";
import classNames from "classnames";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";
import {
  sectionColorFields,
  textColorSelect,
} from "@/app/(admin)/editor/fields/color-fields.fields";
import { typographyFields } from "@/app/(admin)/editor/fields/typography.fields";

export const SectionTwoColumnsBlock = {
  fields: {
    headingText: {
      type: "text",
      label: "Heading",
    },
    headingColor: {
      ...textColorSelect,
      label: "Heading Color",
    },
    headingFont: {
      label: "Heading Font",
      ...typographyFields.font,
    },
    headingFontSize: {
      label: "Heading Font Size",
      ...typographyFields.fontSize,
    },
    ...sectionColorFields,
    ...layoutFields,
  },
  defaultProps: {
    headingFontSize: {
      default: "text-3xl",
      sm: "text-3xl",
      md: "text-3xl",
      lg: "text-6xl",
      xl: "text-6xl",
    },
    splitAmounts: {
      default: "1",
      sm: "1",
      md: "2",
      lg: "2",
      xl: "2",
    },
    orientation: {
      default: "flex-col",
      sm: "flex-col",
      md: "flex-row",
      lg: "flex-row",
      xl: "flex-row",
    },
  },
  render: (props: any) => {
    const defaultStyles = "section-two-columns relative flex overflow-hidden";

    const containerClasses = twMerge(
      defaultStyles,
      parseResponsiveTailwindValue(props.marginY),
      parseResponsiveTailwindValue(props.paddingX),
      parseResponsiveTailwindValue(props.paddingY),
      parseResponsiveTailwindValue(props.justifyContent),
      parseResponsiveTailwindValue(props.align),
      parseResponsiveTailwindValue(props.alignContent),
      parseResponsiveTailwindValue(props.height),
      parseResponsiveTailwindValue(props.orientation),
      parseResponsiveTailwindValue(props.flexDirection),
      props.backgroundColor,
    );

    const headingClasses = twMerge(
      "whitespace-pre",
      props.headingColor,
      props.headingFont,
      parseResponsiveTailwindValue(props.headingFontSize),
    );

    const contentClasses = twMerge(
      "w-full flex justify-center mx-auto h-full overflow-hidden relative",
      props.contentBackgroundColor,
    );

    return (
      <div className={containerClasses}>
        {props.headingText && (
          <div className="absolute z-10 pt-20 md:pt-0 bottom-[10%] md:border-[20%]] left-[20%] lg:left-[30%]">
            <div className="flex flex-col gap-8 md:gap-0 md:flex-row">
              <h1
                className={classNames(
                  "w-[2em] whitespace-break-spaces text-right !leading-[0.6] text-white m-0",
                  headingClasses,
                )}
              >
                GET IN
              </h1>
              <h1
                className={classNames(
                  "self-end !leading-[0.6] md:translate-x-[0.8em] orange-roughy m-0",
                  headingClasses,
                )}
              >
                TOUCH
              </h1>
            </div>
          </div>
        )}
        <div className={contentClasses}>
          <div
            className={classNames(
              "w-full h-full max-w-[450px] lg:max-w-[600px]",
            )}
          >
            {props.puck.renderDropZone({
              zone: "card-1",
              style: {
                width: "100%",
                height: "100%",
                overflow: "hidden",
              },
            })}
          </div>
        </div>
        <div className={classNames("w-full h-full relative hidden md:block")}>
          {props.puck.renderDropZone({
            zone: "card-2",
            minHeight: "100px",
            className: classNames(
              twMerge(parseResponsiveTailwindValue(props.flexWrap)),
            ),
            style: {
              width: "100%",
              height: "100%",
              overflow: "hidden",
            },
          })}
        </div>
      </div>
    );
  },
};
