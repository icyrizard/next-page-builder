import React from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "@/components/blocks/components/Button";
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

export const SectionFullMiddle = {
  label: "Section Full Middle",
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
    const defaultStyles = "relative grid grid-cols-12 grid-rows-12 gap-4 pt-20";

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

    const buttonClasses = twMerge("my-2 font-button", props.buttonColor);

    const textContent = {
      headingText: props.headingText,
      subheadingText: props.subheadingText,
      buttonText: props.buttonText,
      mainText: props.mainText,
    };

    return (
      <FadeInSection>
        <div>
          <section className={containerClasses}>
            <div className="main-container relative col-start-2 md:col-start-3 col-end-12 md:col-end-11 md:row-start-4 md:row-end-10">
              <div
                className={twMerge(
                  "text-container py-10 w-full font-body flex flex-col items-center gap-8 justify-center md:py-[4rem]" +
                    " px-10" +
                    " lg:px-16",
                  props.contentBackgroundColor,
                )}
              >
                {props.puck.renderDropZone({
                  zone: "text",
                  minHeight: "2rem",
                  style: { width: "100%", height: "100%" },
                })}
                {textContent.buttonText && (
                  <div className="flex flex-col gap-2 lg:max-w-[60ch]">
                    <Button
                      colorPalette={props.buttonColorPalette}
                      className={buttonClasses}
                    >
                      {textContent.buttonText}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </section>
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
        </div>
      </FadeInSection>
    );
  },
};
