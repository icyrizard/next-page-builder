import React from "react";
import { twMerge } from "tailwind-merge";
import {
  getDefaultSectionResolveData,
  getSectionResolveFields,
} from "@/app/(admin)/editor/fields/section.fields";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";
import {
  buttonColorFields,
  sectionColorFields,
  textColorSelect,
} from "@/app/(admin)/editor/fields/color-fields.fields";
import { ResponsiveField } from "@/app/(admin)/editor/fields/utils/responsive-field.utils";
import Image from "next/image";
import { typographyFields } from "@/app/(admin)/editor/fields/typography.fields";

const imageLib = require("@/app/image-repository/image-lib.json");

export const SectionBannerBlock = {
  label: "Section Banner",
  resolveData: getDefaultSectionResolveData(),
  resolveFields: getSectionResolveFields({
    backgroundSrc: {
      type: "select",
      label: "Background Image",
      options: imageLib.map((image: any) => ({
        label: image.name,
        value: image.path,
      })),
    },
    objectPosition: {
      type: "text",
    },
    objectFit: {
      type: "custom",
      label: "Object Fit",
      options: [
        { label: "cover", value: "object-cover" },
        { label: "contain", value: "object-contain" },
        { label: "fill", value: "object-fill" },
        { label: "scale-down", value: "object-scale-down" },
      ],
      render: ResponsiveField,
    },
    headingText: {
      type: "text",
      label: "Heading",
    },
    headingColor: {
      ...textColorSelect,
    },
    subHeadingColor: {
      ...textColorSelect,
    },
    subHeadingFont: {
      label: "SubHeading Font",
      ...typographyFields.font,
    },
    buttonText: {
      type: "text",
      label: "Button Text",
      defaultValue: "Button Text",
    },
    ...sectionColorFields,
    ...buttonColorFields,
  }),
  render: (props: any) => {
    const defaultStyles = "section-banner overflow-x-hidden relative ";

    const containerClasses = twMerge(
      defaultStyles,
      props.backgroundColor,
      parseResponsiveTailwindValue(props.justifyContent),
      parseResponsiveTailwindValue(props.align),
      parseResponsiveTailwindValue(props.alignContent),
      parseResponsiveTailwindValue(props.height),
      parseResponsiveTailwindValue(props.paddingY),
      parseResponsiveTailwindValue(props.paddingX),
      parseResponsiveTailwindValue(props.marginY),
    );

    const contentClasses = twMerge("section-banner__content relative");

    const headingClasses =
      "heading font-header text-5xl text-center leading-none my-0";

    const middleTextClasses =
      "absolute text-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2";

    const bgImageClasses =
      "flex flex-col gap-4 inset-0 w-full h-full object-cover";

    const subHeadingClasses = "text-2xl italic leading-none my-0";

    return (
      <section className={containerClasses}>
        {props.backgroundSrc && (
          <Image
            src={props.backgroundSrc}
            alt={props.alt || props.srcbackgroundSrc || "Bg image"}
            className={bgImageClasses}
            sizes="(max-width: 393px) 100vw, (max-width: 1200px) 80vw, 33vw"
            fill
            style={{
              width: "100%",
              height: "100%",
              objectPosition: props.objectPosition,
            }}
          />
        )}
        <div className={middleTextClasses}>
          <h1 className={twMerge(headingClasses, props.headingColor)}>
            {props.headingText}
          </h1>
          {props.subheadingText && (
            <h2 className={twMerge(subHeadingClasses, props.subHeadingColor)}>
              {props.subheadingText}
            </h2>
          )}
        </div>
      </section>
    );
  },
};
