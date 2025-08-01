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

export const SectionMultiColumnsBlock = {
  fields: {
    headingText: {
      type: "text",
      label: "Heading",
    },
    headingColor: {
      ...textColorSelect,
    },
    headingFont: {
      ...typographyFields.font,
    },
    headingFontSize: {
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
    const defaultStyles = "section-multi-columns relative flex overflow-hidden";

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
      props.backgroundColor,
    );

    const headingClasses = twMerge(
      "whitespace-pre",
      props.headingColor,
      props.headingFont,
      parseResponsiveTailwindValue(props.headingFontSize),
    );

    const contentClasses = twMerge(
      "grid w-full my-2 h-full overflow-hidden relative",
      props.contentBackgroundColor,
    );

    return (
      <div className={containerClasses}>
        {props.headingText && (
          <div className="md:absolute z-10 w-full pt-20 md:pt-0 md:top-32 flex justify-center items-center">
            <h1 className={headingClasses}>{props.headingText}</h1>
          </div>
        )}
        <div
          style={{
            gridTemplateColumns: `repeat(12, 1fr)`,
            gridTemplateRows: "repeat(12, 1fr)",
          }}
          className={contentClasses}
        >
          {props.puck.renderDropZone({
            zone: "card-1",
            className:
              "text-lg font-raleway row-start-2 md:row-start-[5] row-end-[8] col-start-2" +
              " col-end-12 pl-4" +
              " self-start" +
              " border-l" +
              " border-secondary",
          })}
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

function Card() {
  return (
    <div>
      <h1>Card</h1>
    </div>
  );
}
