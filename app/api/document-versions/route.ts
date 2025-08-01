import { NextRequest, NextResponse } from "next/server";
import { ApiError } from "@/app/types/ApiError.type";
import {
  DocumentVersionSelect,
  selectDocumentVersionTransformer,
} from "@/db/schema/documentVersion.schema";
import {
  DocumentVersionService,
  insertDocumentVersionSchema,
} from "@/app/services/document-version/document-version.service";

export type DocumentVersionApiResponse =
  | DocumentVersionSelect
  | { error?: ApiError };

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const documentVersionService = new DocumentVersionService();

  const body = await req.body;
  const parsed = insertDocumentVersionSchema.safeParse(body);

  if (parsed.error) {
    return NextResponse.json(
      {
        error: {
          code: 400,
          message: "Invalid request body",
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

  const documentVersionTransformed =
    selectDocumentVersionTransformer.safeParse(documentVersion);

  return NextResponse.json(
    documentVersionTransformed as DocumentVersionApiResponse,
  );
}
