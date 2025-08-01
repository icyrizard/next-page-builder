import React from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { FieldLabel } from "@/components/admin-ui/overrides";
import { ResponsiveField } from "@/app/(admin)/editor/fields/utils/responsive-field.utils";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";

const imageLib = require("@/app/image-repository/image-lib.json");

export const ImageBlock = {
  fields: {
    src: {
      type: "select",
      label: "Image",
      options: imageLib.map((image: any) => ({
        label: image.name,
        value: image.path,
      })),
    },
    objectPosition: {
      type: "text",
    },
    alt: {
      type: "text",
    },
    className: {
      type: "text",
    },
    height: {
      type: "text",
    },
    enableShadow: {
      type: "custom",
      label: "Enable Shadow",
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
  },
  defaultProps: {
    src: "",
    objectPosition: "center",
    alt: "",
    className: "",
    enableShadow: false,
  },
  render: (props: any) => {
    const hasShadow = props.enableShadow ? "shadow-md" : "";
    const objectFit = parseResponsiveTailwindValue(props.objectFit);
    const className = twMerge(hasShadow, props.className, objectFit);

    return (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <Image
          src={props.src}
          alt={props.alt || props.src || "No image"}
          className={className}
          sizes="(max-width: 393px) 100vw, (max-width: 1200px) 80vw, 33vw"
          fill
          style={{
            width: "100%",
            height: "100%",
            objectPosition: props.objectPosition,
          }}
        />
      </div>
    );
  },
};
