import React from "react";
import { twMerge } from "tailwind-merge";
import { layoutFields } from "@/app/(admin)/editor/fields/layout.fields";
import { parseResponsiveTailwindValue } from "@/app/(admin)/editor/fields/utils/parse-responsive-value.utils";
import {
  borderFields,
  sectionColorFields,
} from "@/app/(admin)/editor/fields/color-fields.fields";
import { responsiveFieldNumber } from "@/app/(admin)/editor/fields/utils/responsive-field-number.utils";

export const CardBlock = {
  fields: {
    ...layoutFields,
    gridColumnStart: {
      label: "Start Grid Columns",
      type: "custom",
      min: 1,
      max: 12,
      render: responsiveFieldNumber,
    },
    gridColumnSize: {
      label: "Grid Column size",
      type: "custom",
      min: 1,
      max: 12,
      render: responsiveFieldNumber,
    },
    gridRowStart: {
      label: "Start Grid Rows",
      type: "custom",
      min: 1,
      max: 12,
      render: responsiveFieldNumber,
    },
    gridRowSize: {
      label: "Grid Row size",
      type: "custom",
      min: 1,
      max: 12,
      render: responsiveFieldNumber,
    },
    ...sectionColorFields,
    ...borderFields,
    dropzoneClassName: {
      type: "text",
      label: "Dropzone Classes",
    },
  },
  render: (props: any) => {
    const defaultStyles = "w-full h-full relative overflow-hidden";

    const containerClasses = twMerge(
      defaultStyles,
      parseResponsiveTailwindValue(props.marginY),
      parseResponsiveTailwindValue(props.paddingX),
      parseResponsiveTailwindValue(props.paddingY),
      parseResponsiveTailwindValue(props.justifyContent),
      parseResponsiveTailwindValue(props.align),
      parseResponsiveTailwindValue(props.alignContent),
      parseResponsiveTailwindValue(props.height),
      parseResponsiveTailwindValue(props.orientation),
      props.backgroundColor,
    );

    const dropzoneClasses = twMerge(
      "overflow-hidden",
      parseResponsiveTailwindValue(props.borderPosition),
      props.borderColor,
      props.dropzoneClassName,
      props.contentBackgroundColor,
      parseResponsiveTailwindValue(props.gridColumnStart, "col-start"),
      parseResponsiveTailwindValue(props.gridColumnSize, "col-end"),
      parseResponsiveTailwindValue(props.gridRowStart, "row-start"),
      parseResponsiveTailwindValue(props.gridRowSize, "row-end", true),
    );

    return (
      <div className={containerClasses}>
        <div
          className="w-full h-full grid"
          style={{
            gridTemplateColumns: "repeat(12, 1fr)",
            gridTemplateRows: "repeat(12, 1fr)",
          }}
        >
          {props.puck.renderDropZone({
            zone: "card-content",
            className: dropzoneClasses,
            style: {
              display: "block",
              width: "100%",
              height: "100%",
            },
          })}
        </div>
      </div>
    );
  },
};

// import React, { ReactElement } from "react";
// import { ComponentConfig } from "@/core/types";
// import styles from "./styles.module.css";
// import { getClassNameFactory } from "@/core/lib";
// import dynamic from "next/dynamic";
// import dynamicIconImports from "lucide-react/dynamicIconImports";
// import { withLayout, WithLayout } from "../../components/Layout";
//
// const getClassName = getClassNameFactory("Card", styles);
//
// const icons = Object.keys(dynamicIconImports).reduce<
//   Record<string, ReactElement>
// >((acc, iconName) => {
//   const El = dynamic((dynamicIconImports as any)[iconName]);
//
//   return {
//     ...acc,
//     [iconName]: <El />,
//   };
// }, {});
//
// const iconOptions = Object.keys(dynamicIconImports).map((iconName) => ({
//   label: iconName,
//   value: iconName,
// }));
//
// export type CardProps = WithLayout<{
//   title: string;
//   description: string;
//   icon?: string;
//   mode: "flat" | "card";
// }>;
//
// const CardInner: ComponentConfig<CardProps> = {
//   fields: {
//     title: { type: "text" },
//     description: { type: "textarea" },
//     icon: {
//       type: "select",
//       options: iconOptions,
//     },
//     mode: {
//       type: "radio",
//       options: [
//         { label: "card", value: "card" },
//         { label: "flat", value: "flat" },
//       ],
//     },
//   },
//   defaultProps: {
//     title: "Title",
//     description: "Description",
//     icon: "Feather",
//     mode: "flat",
//   },
//   render: ({ title, icon, description, mode }) => {
//     return (
//       <div className={getClassName({ [mode]: mode })}>
//         <div className={getClassName("inner")}>
//           <div className={getClassName("icon")}>{icon && icons[icon]}</div>
//
//           <div className={getClassName("title")}>{title}</div>
//           <div className={getClassName("description")}>{description}</div>
//         </div>
//       </div>
//     );
//   },
// };
//
// export const Card = withLayout(CardInner);
