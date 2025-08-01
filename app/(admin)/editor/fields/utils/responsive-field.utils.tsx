"use client";
import React, { useState } from "react";
import { FieldLabel, AutoField } from "@/components/admin-ui/overrides";

export const ResponsiveField = ({ field, onChange, value, label }: any) => {
  const breakpoints = ["default", "md", "lg"];
  const [activeTab, setActiveTab] = useState("default");

  return (
    <div className="space-y-2">
      <FieldLabel label={label} />
      <div className="border-b border-gray-300 flex space-x-2">
        {breakpoints.map((breakpoint) => (
          <button
            key={breakpoint}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 cursor-pointer transition-colors ${
              activeTab === breakpoint
                ? "border-blue text-blue"
                : "border-transparent text-gray-1 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab(breakpoint)}
          >
            {breakpoint}
          </button>
        ))}
      </div>

      <div className="p-4 border rounded-lg">
        {breakpoints.map(
          (breakpoint) =>
            activeTab === breakpoint && (
              <div key={breakpoint}>
                <AutoField
                  field={{ type: "radio", options: field.options }}
                  value={
                    value?.[breakpoint] || field?.defaultValue?.[breakpoint]
                  }
                  onChange={(v) => {
                    onChange({
                      ...(typeof value === "string" ? {} : value),
                      [breakpoint]: v,
                    });
                  }}
                />
              </div>
            ),
        )}
      </div>
    </div>
  );
};
