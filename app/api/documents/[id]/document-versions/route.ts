import { NextRequest, NextResponse } from "next/server";
import {
  DocumentVersionService,
  insertDocumentVersionSchema,
} from "@/app/services/document-version/document-version.service";
import { selectDocumentVersionTransformer } from "@/db/schema/documentVersion.schema";
import { getService } from "@/app/ioc/helpers";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const documentVersionService = getService(DocumentVersionService);

  const documentVersionRecord =
    await documentVersionService.findByIdDocumentVersion(id as string);

  const documentVersionTransformed =
    selectDocumentVersionTransformer.safeParse(Document);

  if (documentVersionTransformed.error) {
    return NextResponse.json(
      {
        error: documentVersionTransformed.error,
      },
      {
        status: 404,
      },
    );
  }

  if (!documentVersionRecord) {
    return NextResponse.json(
      {
        error: {
          code: 404,
          message: "Not found",
        },
      },
      {
        status: 404,
      },
    );
  }

  return NextResponse.json(documentVersionRecord);
}

export async function POST(
  req: NextRequest,
  params: { params: Promise<{ id: string }> },
) {
  const resolvedParams = await params.params;
  const { id } = resolvedParams;

  const documentVersionService = new DocumentVersionService();

  const body = await req.json();
  const parsed = insertDocumentVersionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          message: "Validation error",
          errors: parsed.error,
        },
      },
      {
        status: 400,
      },
    );
  }

  const documentVersion = await documentVersionService.createForDocument(
    id as string,
    parsed.data,
  );

  const documentVersionResponse =
    selectDocumentVersionTransformer.safeParse(documentVersion);

  if (documentVersionResponse.error) {
    return NextResponse.json(
      {
        error: documentVersionResponse.error,
      },
      {
        status: 400,
      },
    );
  }

  return NextResponse.json(documentVersionResponse.data, {
    status: 201,
  });
}
