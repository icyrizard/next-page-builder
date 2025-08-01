import {
  DocumentSelect,
  documentSelectTransformer,
  updateDocumentSchema,
} from "@/db/schema/document.schema";
import { ApiError } from "@/app/types/ApiError.type";
import { NextRequest, NextResponse } from "next/server";
import { DocumentService } from "@/app/services/document/document.service";
import { getService } from "@/app/ioc/helpers";

export type DocumentApiResponse = DocumentSelect | { error?: ApiError };

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse<DocumentApiResponse>> {
  const { id } = await params;
  const documentService = getService(DocumentService);
  const document = await documentService.findById(id);

  const documentTransformed = documentSelectTransformer.safeParse(document);

  if (documentTransformed.error) {
    console.error(documentTransformed.error);

    return NextResponse.json(
      {
        error: {
          message: "Failed to get Document",
        },
      },
      {
        status: 404,
      },
    );
  }

  return NextResponse.json(documentTransformed.data);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse<DocumentApiResponse>> {
  const documentService = getService(DocumentService);

  const { id } = await params;
  const body = await req.json();

  const documentData = updateDocumentSchema.safeParse(body);

  if (!documentData.success) {
    return NextResponse.json(
      {
        error: {
          message: "Failed to update Document",
          errors: documentData.error,
        },
      },
      {
        status: 400,
      },
    );
  }

  const documentUpdated = await documentService.update(id, documentData.data);

  if (!documentUpdated) {
    return NextResponse.json(
      {
        error: {
          message: "Document not found",
        },
      },
      {
        status: 404,
      },
    );
  }

  const documentTransformed =
    documentSelectTransformer.safeParse(documentUpdated);

  if (!documentTransformed.success) {
    return NextResponse.json(
      {
        error: {
          message: "Failed to create Document",
          errors: documentTransformed.error,
        },
      },
      {
        status: 400,
      },
    );
  }

  return NextResponse.json(documentTransformed.data);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse<{ message: string }>> {
  const { id } = await params;

  const documentService = getService(DocumentService);

  await documentService.deleteDocument(id);

  return NextResponse.json({ message: "Document deleted" });
}
