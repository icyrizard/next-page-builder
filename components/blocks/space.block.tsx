import React from "react";
import { FieldLabel } from "@/components/admin-ui/overrides";
import { layoutFields } from "@/app/(admin)/editor/fields/layout.fields";
import {
  sectionColorFields,
  textColorSelect,
} from "@/app/(admin)/editor/fields/color-fields.fields";
import { twMerge } from "tailwind-merge";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";
import { FadeInSection } from "@/components/web/fade-in-section";
import classNames from "classnames";

export const SpaceBlock = {
  fields: {
    ...layoutFields,
    ...sectionColorFields,
    headingColor: {
      ...textColorSelect,
    },
    enableHeading: {
      type: "custom",
      label: "Enable Heading",
      render: ({ field, onChange, value, label }: any) => {
        return (
          <>
            <FieldLabel label={label} />
            <input
              type="checkbox"
              id={field}
              name={field}
              checked={value}
              onChange={(e) => onChange(e.target.checked)}
            />
          </>
        );
      },
    },
  },
  render: (props: any) => {
    const defaultStyles =
      "section-space relative w-full flex justify-center items-center";

    const sectionClasses = twMerge(
      defaultStyles,
      props.backgroundColor,
      parseResponsiveTailwindValue(props.marginY),
      parseResponsiveTailwindValue(props.paddingX),
      parseResponsiveTailwindValue(props.paddingY),
      parseResponsiveTailwindValue(props.align),
      parseResponsiveTailwindValue(props.height),
    );

    const headingClasses = twMerge("space-heading w-full", props.headingColor);
    const containerClasses = twMerge(
      "flex justify-center items-center container mx-auto",
    );

    return (
      <FadeInSection sectionId={props.sectionId}>
        <section className={sectionClasses}>
          <div
            className={classNames("section-space__container", containerClasses)}
          >
            {props.enableHeading &&
              props.puck.renderDropZone({
                zone: "section-reviews-text",
                className: headingClasses,
                minEmptyHeight: 100,
              })}
          </div>
        </section>
      </FadeInSection>
    );
  },
};
