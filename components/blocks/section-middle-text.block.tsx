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

export const SectionMiddleTextBlock = {
  label: "Section Middle Text",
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
    const defaultStyles = "section-middle-text overflow-x-hidden relative";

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
      "section-middle-text__content relative grid grid-cols-12 grid-rows-12 gap-4 pt-20",
    );

    const buttonClasses = twMerge("my-2 font-button", props.buttonColor);

    const textContent = {
      headingText: props.headingText,
      subheadingText: props.subheadingText,
      buttonText: props.buttonText,
      mainText: props.mainText,
    };

    const headingClasses =
      "heading font-header text-5xl text-center leading-none relative";

    return (
      <FadeInSection>
        <section className={containerClasses}>
          <h1 className={twMerge(headingClasses, props.headingColor)}>
            {props.headingText}
          </h1>
          <div className={contentClasses}>
            <div className="main-container relative col-start-1 md:col-start-2 col-end-13 md:col-end-10 md:row-start-4 md:row-end-10">
              <div className="image-container absolute hidden md:block bottom-0 lg:top-0 md:w-[22rem] h-[30rem] w-[20rem] right-0 translate-x-[30%] md:translate-x-[90%] lg:translate-x-[85%] md:translate-y-[-65%] lg:translate-y-[-10%]">
                {props.puck.renderDropZone({
                  zone: "image:md",
                  minHeight: "20rem",
                  style: { width: "100%", height: "100%" },
                })}
              </div>
              <div
                className={twMerge(
                  "text-container py-16 w-full font-body flex justify-center md:py-[4rem] px-10 lg:px-16",
                  props.contentBackgroundColor,
                )}
              >
                <div className="flex flex-col gap-2 w-full lg:max-w-[60ch]">
                  <div className="flex-shrink">
                    {props.puck.renderDropZone({ zone: "mainText" })}
                  </div>
                  <div className="flex-grow">
                    <Button className={buttonClasses}>
                      {textContent.buttonText}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="image-container md:hidden w-full flex justify-end -mb-20 -mr-8">
          <div className="relative w-[65vw] max-w-[16rem] h-[25rem] translate-y-[-50%] translate-x-[29%] md:translate-x-[-10%]">
            {props.puck.renderDropZone({
              zone: "image:sm",
              minHeight: "20rem",
              className: "w-full h-full",
            })}
          </div>
        </div>
      </FadeInSection>
    );
  },
};
