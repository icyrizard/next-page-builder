import React from "react";
import { twMerge } from "tailwind-merge";
import {
  getDefaultSectionResolveData,
  getSectionResolveFields,
} from "@/app/(admin)/editor/fields/section.fields";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";
import { FadeInSection } from "@/components/web/fade-in-section";
import {
  sectionColorFields,
  textColorSelect,
} from "@/app/(admin)/editor/fields/color-fields.fields";
import { layoutFields } from "@/app/(admin)/editor/fields/layout.fields";
import { FieldLabel } from "@/components/admin-ui/overrides";
import classNames from "classnames";

export const SectionReviewsBlock = {
  label: "Reviews v1",
  resolveData: getDefaultSectionResolveData(),
  resolveFields: getSectionResolveFields({
    sectionId: {
      type: "text",
      label: "Section ID",
      defaultValue: "offer-details",
    },
    paddingX: layoutFields.paddingX,
    paddingY: layoutFields.paddingY,
    gap: layoutFields.gap,
    flexDirection: layoutFields.flexDirection,
    headingText: {
      type: "text",
      label: "Heading",
    },
    headingColor: {
      ...textColorSelect,
    },
    buttonText: {
      type: "text",
      label: "Button Text",
      defaultValue: "Button Text",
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
    borderColor: {
      type: "radio",
      label: "Border Color",
      options: [
        { label: "None", value: "divide-none" },
        { label: "Primary", value: "divide-primary" },
        { label: "Secondary", value: "divide-secondary" },
        { label: "Tertiary", value: "divide-tertiary" },
        { label: "Neutral", value: "divide-neutral" },
        { label: "Dark", value: "divide-black-1" },
        { label: "Grey", value: "divide-neutral-600" },
        { label: "Reset", value: "" },
      ],
    },
  }),
  render: (props: any) => {
    const defaultStyles = "section-reviews relative w-full";

    const flipHorizontal = props.flipHorizontal ? "row-reverse" : "";

    const sectionClasses = twMerge(
      defaultStyles,
      props.backgroundColor,
      parseResponsiveTailwindValue(props.marginY),
      parseResponsiveTailwindValue(props.paddingX),
      parseResponsiveTailwindValue(props.paddingY),
      parseResponsiveTailwindValue(props.align),
      parseResponsiveTailwindValue(props.height),
    );

    const itemClasses = twMerge(
      "section-reviews__item w-full",
      parseResponsiveTailwindValue(props.justifyContent),
      parseResponsiveTailwindValue(props.alignContent),
      parseResponsiveTailwindValue(props.flexWrap),
      parseResponsiveTailwindValue(props.gap),
      parseResponsiveTailwindValue(props.flexDirection),
    );

    const headingClasses = twMerge(
      "reviews-title w-full text-6xl text-center text-primary absolute z-[1] m-0 top-0 leading-[1.5] -translate-y-[50%]",
      props.heading,
    );

    const containerClasses = twMerge(
      "flex flex-col lg:flex-row gap-4 items-center justify-center h-full mx-auto max-w-[800px]",
      flipHorizontal ? "lg:flex-row-reverse" : "",
    );

    const imageContainerClasses = twMerge(
      "relative flex justify-start w-full lg:w-1/2 min-h-[250px]",
    );

    return (
      <FadeInSection sectionId={props.sectionId}>
        <section className={sectionClasses}>
          {props.headingText && (
            <h2 className={headingClasses}>{props.headingText}</h2>
          )}

          <div
            className={classNames(
              "section-reviews__container",
              containerClasses,
            )}
          >
            <div
              className={classNames(
                "section-reviews__image-container",
                imageContainerClasses,
              )}
            >
              <div className="section-reviews__image w-full min-h-[500px]">
                {props.puck.renderDropZone({
                  zone: "offer-detail-image",
                  minEmptyHeight: 256,
                  className: "w-full h-full shadow rounded-lg",
                })}
              </div>
            </div>
            <div className="section-reviews__text-container w-full lg:w-1/2">
              {props.puck.renderDropZone({
                zone: "section-reviews-text",
                className: itemClasses,
                style: {
                  height: "100%",
                },
              })}
            </div>
          </div>
        </section>
      </FadeInSection>
    );
  },
};
