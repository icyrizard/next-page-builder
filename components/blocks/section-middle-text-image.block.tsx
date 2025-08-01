import React from "react";
import { FieldLabel } from "@/components/admin-ui/overrides";
import { twMerge } from "tailwind-merge";
import {
  getDefaultSectionResolveData,
  getSectionResolveFields,
} from "@/app/(admin)/editor/fields/section.fields";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";
import { sectionColorFields } from "@/app/(admin)/editor/fields/color-fields.fields";
import { ResponsiveField } from "@/app/(admin)/editor/fields/utils/responsive-field.utils";
import Image from "next/image";

const imageLib = require("@/app/image-repository/image-lib.json");

export const SectionMiddleTextImage = {
  label: "Section Middle Text Image",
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
    ...sectionColorFields,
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
    const defaultStyles =
      "section-middle-text-image overflow-x-hidden relative grid grid-cols-12 grid-rows-4 gap-4";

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
      "section-middle-text-image__content relative flex",
      "row-start-2 lg:row-start-2 col-start-1 lg:col-start-3 xl:col-start-6 col-end-13 lg:col-end-12 md:row-end-6" +
        " row-end-6",
      props.contentBackgroundColor,
      props.flipHorizontal
        ? "flex-row-reverse col-start-1 xl:col-start-4 col-end-13 xl:col-end-10"
        : "",
    );

    const imageContainerClasses =
      "z-1 shrink-0 top-0 left-0 relative w-[14rem] h-full hidden sm:block";
    const textContainerClasses = "py-12 px-12";

    const bgImageClasses =
      "flex flex-col gap-4 inset-0 w-full h-full object-cover";

    return (
      <section
        style={{
          gridTemplateRows: "repeat(6, minmax(0, 1fr))",
        }}
        className={containerClasses}
      >
        <div className={contentClasses}>
          <div className={imageContainerClasses}>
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
          </div>
          <div className={textContainerClasses}>
            {props.puck.renderDropZone({ zone: "mainText" })}
          </div>
          <div
            style={{
              outline: "1px solid #171717",
              outlineOffset: "-30px",
            }}
            className="absolute py-12 px-12 z-10 w-full h-full"
          ></div>
        </div>
      </section>
    );
  },
};
