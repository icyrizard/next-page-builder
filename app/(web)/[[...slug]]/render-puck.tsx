"use client";

import { Render } from "@measured/puck";
import React from "react";
import { DocumentSelect } from "@/db/schema/document.schema";
import { getPuckConfig } from "@/components/blocks/puck.config";

type RenderPuckProps = {
  document: DocumentSelect;
};

export function RenderPuck({ document }: RenderPuckProps) {
  console.log("Rendering Puck with document:", document);
  const documentVersion = document?.documentVersions[0];
  console.log({ documentVersion });
  const { data } = documentVersion || {};

  const puckConfig = getPuckConfig({
    showNavigation: documentVersion.showNavigation,
    stickyNavigation: true,
    showFooter: true,
  });

  console.log({data, puckConfig})
  // @ts-ignore
  return <Render config={puckConfig} data={data} />;
}
