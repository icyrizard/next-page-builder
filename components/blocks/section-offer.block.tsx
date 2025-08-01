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

export const SectionOfferBlockV1 = {
  label: "Offer Block (v1)",
  resolveData: getDefaultSectionResolveData(),
  resolveFields: getSectionResolveFields({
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
    enableHeading: {
      type: "custom",
      label: "Enable Heading",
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
    headingPosition: {
      type: "radio",
      label: "Heading Position",
      options: [
        { label: "Top", value: "top" },
        { label: "Bottom", value: "bottom" },
      ],
    },
    enableDivider: {
      type: "custom",
      label: "Enable Divider",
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
    const defaultStyles = "section-offer relative w-full";

    const containerClasses = twMerge(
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
      "grid grid-flow-row gap-8 sm:gap-4 sm:grid-flow-col sm:auto-cols-[minmax(222px,28vw)] sm:justify-evenly" +
        " sm:gap-[2vw] gap-12 order-1",
    );

    const headingOrderClass =
      props.headingPosition === "top" ? "order-1" : "order-2";
    const headingClasses = twMerge(
      headingOrderClass,
      "offer-title w-full px-4",
      props.heading,
    );

    return (
      <FadeInSection>
        <section className={containerClasses}>
          <div className="section-offer__container flex flex-col gap-8 h-full">
            {props.enableHeading &&
              props.puck.renderDropZone({
                zone: "offer-title",
                minEmptyHeight: 300,
                className: headingClasses,
              })}
            {props.puck.renderDropZone({
              zone: "offer",
              className: itemClasses,
              style: {
                height: "100%",
              },
            })}
          </div>
        </section>
      </FadeInSection>
    );
  },
};
