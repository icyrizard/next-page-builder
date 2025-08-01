import React from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "@/components/blocks/components/Button";
import { FieldLabel, AutoField } from "@/components/admin-ui/overrides";

import {
  getDefaultSectionResolveData,
  getSectionResolveFields,
} from "@/app/(admin)/editor/fields/section.fields";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";

export const HeaderSectionABlock = {
  label: "Header (v1)",
  resolveData: getDefaultSectionResolveData(),
  resolveFields: getSectionResolveFields({
    headingText: {
      type: "text",
      label: "Heading",
    },
    subheadingText: {
      type: "text",
      label: "Subheading",
    },
    buttonText: {
      type: "text",
      label: "Button Text",
      defaultValue: "Button Text",
      render: ({ field, value, onChange }: any) => {
        return (
          <div>
            <FieldLabel label={field.label} />
            <AutoField
              field={{ type: "select", options: field.options }}
              value={value}
              onChange={(v) => onChange(v)}
            />
          </div>
        );
      },
    },
    buttonColor: {
      type: "select",
      label: "Button Color",
      options: [
        {
          label: "Primary",
          value: "bg-primary/40 hover:bg-primary/90",
        },
        {
          label: "Secondary",
          value: "bg-secondary hover:bg-secondary/90",
        },
      ],
    },
    background: {
      type: "select",
      label: "Background",
      defaultValue: "banner-1",
      options: [
        {
          label: "Banner 1",
          value: "banner-1.jpg",
        },
        {
          label: "Banner 2",
          value: "banner-2.jpg",
        },
        {
          label: "Banner 3",
          value: "banner-3.jpg",
        },
        {
          label: "Banner 4",
          value: "banner-4.jpg",
        },
        {
          label: "Banner 5",
          value: "banner-5.jpg",
        },
      ],
    },
    backgroundPositionY: {
      type: "select",
      label: "Background Position Y percentage",
      defaultValue: "0%",
      options: [
        {
          label: "0",
          value: "0%",
        },
        {
          label: "10",
          value: "10%",
        },
        {
          label: "15",
          value: "15%",
        },
        {
          label: "25",
          value: "25%",
        },
        { label: "35%", value: "35%" },
        { label: "50%", value: "50%" },
        { label: "65%", value: "65%" },
        { label: "75%", value: "75%" },
        { label: "85%", value: "85%" },
        { label: "100%", value: "100%" },
      ],
    },
    backgroundPositionX: {
      type: "select",
      label: "Background Position X percentage",
      defaultValue: "0%",
      options: [
        {
          label: "0",
          value: "0%",
        },
        {
          label: "10",
          value: "10%",
        },
        {
          label: "15",
          value: "15%",
        },
        {
          label: "25",
          value: "25%",
        },
        { label: "35%", value: "35%" },
        { label: "50%", value: "50%" },
        { label: "65%", value: "65%" },
        { label: "75%", value: "75%" },
        { label: "85%", value: "85%" },
        { label: "100%", value: "100%" },
      ],
    },
    enableNavigation: {
      type: "custom",
      label: "Enable Navigation",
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
    const { template } = props;
    const templateProps = template?.templateData?.data.props;

    const defaultStyles = "grid";

    let containerClasses = "overflow-hidden relative offer-item";
    let buttonClasses = "my-2 font-button self-center";
    let backgroundClasses = "object-cover w-full h-full";
    let backgroundStyle = {};
    let bannerPath = null;

    if (templateProps) {
      containerClasses = twMerge(
        templateProps.height,
        parseResponsiveTailwindValue(templateProps.justifyContent),
        parseResponsiveTailwindValue(templateProps.alignContent),
      );

      buttonClasses = twMerge(buttonClasses, templateProps.buttonColor);

      backgroundClasses = twMerge(backgroundClasses, templateProps.background);

      backgroundStyle = {
        objectPosition: `${props.backgroundPositionX} ${props.backgroundPositionY}`,
      };

      bannerPath = `/static/media/${templateProps.background}`;
    }

    containerClasses = twMerge(
      containerClasses,
      defaultStyles,
      parseResponsiveTailwindValue(props.justifyContent),
      parseResponsiveTailwindValue(props.align),
      parseResponsiveTailwindValue(props.alignContent),
      parseResponsiveTailwindValue(props.height),
    );

    buttonClasses = twMerge(
      buttonClasses,
      "my-2 font-button",
      props.buttonColor,
    );

    if (props.backgroundPositionY || props.backgroundPositionX) {
      backgroundStyle = {
        objectPosition: `${props.backgroundPositionX} ${props.backgroundPositionY}`,
      };
    }

    if (props.background) {
      bannerPath = `/static/media/${props.background}`;
    }

    const textContent = {
      headingText: props.headingText,
      subheadingText: props.subheadingText,
      buttonText: props.buttonText,
    };

    return (
      <section className={containerClasses}>
        <div className="absolute inset-0 z-0">
          {bannerPath && (
            <img
              src={bannerPath}
              alt="Background"
              className={backgroundClasses}
              style={backgroundStyle}
            />
          )}
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="container mx-auto px-20 py-12 relative z-1">
          <div className="hidden md:block">
            <HeaderLabels />
          </div>
          <div className="max-w-3xl mx-auto text-center flex justify-center flex-col gap-2">
            <div className="py-2">
              <h1 className="font-safira text-4xl text-white-1 leading-none sm:leading-3">
                {textContent.headingText}
              </h1>
              <p className="font-garamond text-3xl italic text-white-1 mx-auto">
                {textContent.subheadingText}
              </p>
            </div>
            {textContent.buttonText && (
              <Button className={buttonClasses}>
                {textContent.buttonText}
              </Button>
            )}
          </div>
          <div className="md:hidden block">
            <HeaderLabels />
          </div>
        </div>
      </section>
    );
  },
};

function HeaderLabels() {
  return (
    <div className="py-2 flex gap-2 justify-center flex-wrap">
      <span className="font-body font-extralight whitespace-nowrap text-white-1 flex gap-2">
        <span>•</span>
        <span className="whitespace-nowrap">Coaching</span>
      </span>
      <span className="font-body font-extralight whitespace-nowrap text-white-1 flex gap-2">
        <span>•</span>
        <span className="whitespace-nowrap">Hypnotherapy</span>
      </span>
      <span className="font-body font-extralight whitespace-nowrap text-white-1 flex gap-2">
        <span>•</span>
        <span className="whitespace-nowrap">Psychedelic assisted Therapy</span>
      </span>
    </div>
  );
}
