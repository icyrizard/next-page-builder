import { NextRequest, NextResponse } from "next/server";
import { DocumentVersionService } from "@/app/services/document-version/document-version.service";
import { getService } from "@/app/ioc/helpers";
import { selectDocumentVersionTransformer } from "@/db/schema/documentVersion.schema";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const documentVersionService = getService(DocumentVersionService);
  const documentVersionRecord =
    await documentVersionService.findByIdDocumentVersion(id);

  if (!documentVersionRecord) {
    return NextResponse.json(
      {
        error: {
          message: "Not found",
        },
      },
      {
        status: 404,
      },
    );
  }

  const documentVersionTransformed = selectDocumentVersionTransformer.safeParse(
    documentVersionRecord,
  );

  return NextResponse.json(documentVersionTransformed.data);
}
