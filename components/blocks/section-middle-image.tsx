import React from "react";
import { twMerge } from "tailwind-merge";
import {
  getDefaultSectionResolveData,
  getSectionResolveFields,
} from "@/app/(admin)/editor/fields/section.fields";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";
import { FadeInSection } from "@/components/web/fade-in-section";
import {
  buttonColorFields,
  sectionColorFields,
  textColorSelect,
} from "@/app/(admin)/editor/fields/color-fields.fields";

export const SectionMiddleImage = {
  label: "Section Middle Image",
  resolveData: getDefaultSectionResolveData(),
  resolveFields: getSectionResolveFields({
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
    ...buttonColorFields,
  }),
  render: (props: any) => {
    const defaultStyles = "section-full-image relative";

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

    return (
      <FadeInSection>
        <section className={containerClasses}>
          <div className="image-container hidden md:block w-full h-full">
            {props.puck.renderDropZone({
              zone: "image:md",
              minHeight: "30rem",
              style: { width: "100%", height: "100%" },
            })}
          </div>
          <div className="image-container md:hidden w-full h-full">
            {props.puck.renderDropZone({
              zone: "image:sm",
              minHeight: "30rem",
              style: { width: "100%", height: "100%" },
            })}
          </div>
        </section>
      </FadeInSection>
    );
  },
};
