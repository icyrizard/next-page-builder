import React from "react";

export const responsiveFieldNumber = ({
  field,
  onChange,
  value,
  label,
}: any) => {
  const breakpoints = ["default", "md", "lg"];

  return (
    <div>TODO Responsive field-number</div>
    // <Box>
    //   <FieldLabel label={label} />
    //   <Tabs.Root defaultValue={"default"} variant="outline" size="sm">
    //     <Tabs.List>
    //       {breakpoints.map((breakpoint) => (
    //         <Tabs.Trigger key={breakpoint} value={breakpoint}>
    //           {breakpoint}
    //         </Tabs.Trigger>
    //       ))}
    //     </Tabs.List>
    //
    //     <Tabs.ContentGroup>
    //       {breakpoints.map((breakpoint) => (
    //         <Tabs.Content value={breakpoint} key={breakpoint}>
    //           <Box key={breakpoint}>
    //             <AutoField
    //               field={{
    //                 type: "number",
    //                 options: field.options,
    //                 min: field.min,
    //                 max: field.max,
    //               }}
    //               value={
    //                 value?.[breakpoint] || field?.defaultValue?.[breakpoint]
    //               }
    //               onChange={(v) => {
    //                 onChange({
    //                   ...(typeof value === "string" ? {} : value),
    //                   [breakpoint]: v,
    //                 });
    //               }}
    //             />
    //           </Box>
    //         </Tabs.Content>
    //       ))}
    //     </Tabs.ContentGroup>
    //   </Tabs.Root>
    // </Box>
  );
};
