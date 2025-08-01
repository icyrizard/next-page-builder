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

export const SectionOfferDetailsBlock = {
  label: "Offer Details (v1)",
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
    const defaultStyles = "section-offer-details relative w-full";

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
      "offer-item w-full",
      parseResponsiveTailwindValue(props.justifyContent),
      parseResponsiveTailwindValue(props.alignContent),
      parseResponsiveTailwindValue(props.flexWrap),
      parseResponsiveTailwindValue(props.gap),
      parseResponsiveTailwindValue(props.flexDirection),
    );

    const headingClasses = twMerge(
      "offer-details-title w-full text-left max-w-[8em] sm:max-w-[unset] text-4xl py-8 relative z-[2]",
      props.headingColor,
      flipHorizontal ? "left-[35%]" : "left-[35%]",
    );

    const containerClasses = twMerge(
      "flex flex-col lg:flex-row gap-8 container mx-auto",
      flipHorizontal ? "lg:flex-row-reverse" : "",
    );

    const imageContainerClasses = twMerge(
      "relative flex justify-start -mt-[8rem] md:-mt-[8rem]",
      flipHorizontal ? "lg: justify-end" : "",
    );

    return (
      <FadeInSection sectionId={props.sectionId}>
        <section className={sectionClasses}>
          {props.headingText && (
            <h2 className={headingClasses}>{props.headingText}</h2>
          )}

          <div
            className={classNames(
              "section-offer-details__container",
              containerClasses,
            )}
          >
            <div
              className={classNames(
                "section-offer-details__image-container",
                imageContainerClasses,
              )}
            >
              <div className="section-offer-details__image w-[40vw] md:[30vw] h-[250px] md:h-[auto] min-h-[350px] max-h-[600px]">
                {props.puck.renderDropZone({
                  zone: "offer-detail-image",
                  minEmptyHeight: 256,
                  className: "w-full h-full shadow",
                })}
              </div>
            </div>
            <div className="section-offer-details__text-container w-full">
              {props.puck.renderDropZone({
                zone: "offer-detail-text",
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
