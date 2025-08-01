import React from "react";
import { layoutFields } from "@/app/(admin)/editor/fields/layout.fields";
import { FieldLabel } from "@/components/admin-ui/overrides";

export function getDefaultSectionResolveData() {
  return async ({ props }: any, { changed }: any) => {
    const templateProps = props.template?.templateData?.data.props;

    if (changed.template) {
      if (templateProps) {
        return {
          props: templateProps,
        };
      }
    }

    return templateProps || {};
  };
}

export const getSectionResolveFields = (otherOptions = {}) => {
  let templateOptions: null = null;

  return async () => {
    if (!templateOptions) {
      const documentResponse = await fetch("/api/documents?isPartial=true");

      const documentData = await documentResponse.json();
      const partialDocuments = documentData.data ?? [];

      templateOptions = partialDocuments.map(
        (doc: { name: any; id: any; latestVersion: { data: any } }) => ({
          label: doc.name,
          value: doc.id,
          data: doc.latestVersion?.data,
        }),
      );
    }

    return {
      template: {
        type: "custom",
        options: [
          {
            label: "-",
            value: {},
          },
          ...(templateOptions ?? []),
        ],
        render({ field, value, onChange }: any) {
          return (
            <div>
              <FieldLabel label="Template" />
              <AutoField
                field={{ type: "select", options: field.options }}
                value={value?.id}
                onChange={(v) => {
                  const templateData = field.options.find(
                    (option: { value: any }) => option.value === v,
                  );
                  onChange({
                    id: v,
                    templateData,
                  });
                }}
              />
            </div>
          );
        },
      },
      ...layoutFields,
      headingText: {
        type: "text",
        label: "Heading",
      },
      subheadingText: {
        type: "text",
        label: "Subheading",
      },
      ...otherOptions,
    };
  };
};
