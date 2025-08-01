import React from "react";
import { getService } from "@/app/ioc/helpers";
import { DocumentService } from "@/app/services/document/document.service";
import { Render } from "@measured/puck";
import { getPuckConfig } from "@/components/blocks/puck.config";

async function getDocumentBySlug(slug: string) {
  const documentService = getService(DocumentService);
  const { record } = await documentService.findByOne("slug", slug as string);

  return record;
}

async function getHomeDocument() {
  const documentService = getService(DocumentService);
  const { record } = await documentService.findByOne("isHome", true);

  return record;
}

// const config = {
//   components: {
//     HeadingBlock: {
//       fields: {
//         children: {
//           type: "text",
//         },
//       },
//       render: ({ children }) => {
//         return <h1>{children}</h1>;
//       },
//     },
//   },
// };
//
// const data = {
//     "content": [
//       {
//         "type": "HeadingBlock",
//         "props": {
//           "id": "HeadingBlock-1234"
//         }
//       }
//     ],
//     "root": {}
//   }

export default async function Page({
                                     params,
                                   }: {
  params: Promise<{ slug: string[] }>;
}) {
  let document;

  const slug = (await params).slug?.at(0) || null;
  const t1 = new Date().getTime();

  if (slug) {
    document = await getDocumentBySlug(slug);
  } else {
    document = await getHomeDocument();
  }

  console.log({document, slug})

  const t2 = new Date().getTime();
  console.log(`Fetch time: ${t2 - t1}ms`);

  if (!document) {
    return (
      <main>
        <h1>Document Not Found!</h1>
      </main>
    );
  }

  const puckConfig = getPuckConfig({
    showNavigation: documentVersion.showNavigation,
    stickyNavigation: true,
    showFooter: true,
  });

  return <Render config={puckConfig} data={data} />;
}

// export default async function Page({
//   params,
// }: {
//   params: Promise<{ slug: string[] }>;
// }) {
//   let document;
//
//   const slug = (await params).slug?.at(0) || null;
//   const t1 = new Date().getTime();
//
//   if (slug) {
//     document = await getDocumentBySlug(slug);
//   } else {
//     document = await getHomeDocument();
//   }
//
//   console.log({document, slug})
//
//   const t2 = new Date().getTime();
//   console.log(`Fetch time: ${t2 - t1}ms`);
//
//   if (!document) {
//     return (
//       <main>
//         <h1>Document Not Found!</h1>
//       </main>
//     );
//   }
//
//   console.log("Document fetched:", document);
//
//   // <RenderPuck document={document} />;
//   console.log("Rendering Puck with document:", document);
//   const documentVersion = document?.documentVersions[0];
//   console.log({ documentVersion });
//   const { data } = documentVersion || {};
//
//   const puckConfig = getPuckConfig({
//     showNavigation: documentVersion.showNavigation,
//     stickyNavigation: true,
//     showFooter: true,
//   });
//
//   console.log({data, puckConfig})
//   // @ts-ignore
//   return <Render config={puckConfig} data={data} />;
// }
