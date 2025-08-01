import React from "react";
import { FieldLabel } from "@/components/admin-ui/overrides";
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

export const SectionFullStory = {
  label: "Section Full Story",
  resolveData: getDefaultSectionResolveData(),
  resolveFields: getSectionResolveFields({
    imageSrc: {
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
    headingFont: {
      label: "Heading Font",
      ...typographyFields.font,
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
    flipHorizontal: {
      type: "custom",
      label: "Flip horizontal",
      defaultValue: false,
      render: ({ field, onChange, value, label }: any) => {
        return (
          <div className="flex items-center gap-2">
            <FieldLabel label={label} />

            <input
              type="checkbox"
              id={field}
              name={field}
              checked={value}
              onChange={(e) => onChange(e.target.checked)}
            />
            <label htmlFor={field}>{label}</label>
          </div>
        );
      },
    },
  }),
  render: (props: any) => {
    const defaultStyles = "section-full-story relative";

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

    const contentClasses = twMerge(
      "section-middle-text-image__content h-full relative",
      props.contentBackgroundColor,
    );

    const imageContainerClasses =
      "w-[8rem] md:w-[18rem] relative float-left h-[30rem] md:h-full mr-[1rem] top-0 z-[1] px-20";

    const textContainerClasses =
      "py-12 relative w-full md:w-[75%] ml-auto xl:mx-auto text-xl px-6 z-[5]";
    const bgImageClasses = "object-cover";

    const headingClasses = twMerge(
      "section-full-story__title text-center absolute w-full top-0 text-5xl z-[10] -translate-y-[100%] m-0",
      props.headingColor,
      props.headingFont,
    );

    return (
      <section className={containerClasses}>
        <div className={contentClasses}>
          {props.headingText && (
            <h1 className={headingClasses}>{props.headingText}</h1>
          )}
          <div className="py-12 w-full h-full relative">
            <div
              className="w-full md:w-[80%] h-full relative z-[2] y-16 mx-auto"
              style={{
                borderTop: "1px solid #181818",
                borderBottom: "1px solid #181818",
              }}
            >
              {props.imageSrc && (
                <div className={twMerge("md:hidden", imageContainerClasses)}>
                  <Image
                    src={props.imageSrc}
                    alt={props.alt || props.imageSrc || "Bg image"}
                    className={bgImageClasses}
                    sizes="(max-width: 393px) 100vw, (max-width: 1200px) 80vw, 33vw"
                    fill
                    style={{
                      width: "100%",
                      height: "100%",
                      objectPosition: props.objectPosition,
                    }}
                  />
                </div>
              )}
              <div className={textContainerClasses}>
                {props.puck.renderDropZone({ zone: "mainText" })}
              </div>
            </div>
          </div>
        </div>
        {props.imageSrc && (
          <div
            className={twMerge(
              "hidden md:absolute md:block",
              imageContainerClasses,
            )}
          >
            <Image
              src={props.imageSrc}
              alt={props.alt || props.imageSrc || "Bg image"}
              className={bgImageClasses}
              sizes="(max-width: 393px) 100vw, (max-width: 1200px) 80vw, 33vw"
              fill
              style={{
                width: "100%",
                height: "100%",
                objectPosition: props.objectPosition,
              }}
            />
          </div>
        )}
      </section>
    );
  },
};
