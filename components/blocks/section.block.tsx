// Updated HeadingBlock configuration
import React from "react";
import { twMerge } from "tailwind-merge";
import { layoutFields } from "@/app/(admin)/editor/fields/layout.fields";

export const SectionBlock = {
  fields: {
    ...layoutFields,
  },
  render: (props: any) => {
    const { height, justifyContent, alignItems } = props;

    const defaultStyles = "grid place-content-center";

    const containerClasses = twMerge(
      defaultStyles,
      justifyContent,
      alignItems,
      height,
    );

    return (
      <div className={containerClasses}>
        <div className="border border-dashed border-gray-300 p-4 min-h-[5em] min-w-[5em]">
          {props.puck.renderDropZone({ zone: "header", allow: ["Heading"] })}
        </div>
      </div>
    );
  },
};
