import { ApiError } from "@/app/types/ApiError.type";
import { DocumentVersionSelect } from "@/db/schema/documentVersion.schema";
import { DocumentVersionApiResponse } from "@/app/api/document-versions/route";
import { CreateDocumentVersion } from "@/app/services/document-version/document-version.service";

export const documentVersionService = {
  getMany: async (documentId: string): Promise<DocumentVersionApiResponse> => {
    const response = await fetch(
      `/api/documents/${documentId}/document-versions`,
    );

    return response.json();
  },
  getById: async (
    documentVersionId: string,
  ): Promise<DocumentVersionSelect> => {
    const response = await fetch(`/api/document-versions/${documentVersionId}`);

    if (!response.ok) {
      const errorResponse: ApiError = await response.json();
      throw new Error(errorResponse.message ?? "Unknown error");
    }

    return response.json();
  },
  create: async (
    documentId: string,
    documentCreate: CreateDocumentVersion,
  ): Promise<DocumentVersionSelect> => {
    const response = await fetch(
      `/api/documents/${documentId}/document-versions`,
      {
        method: "POST",
        body: JSON.stringify(documentCreate),
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    if (!response.ok) {
      const errorResponse: ApiError = await response.json();
      throw new Error(errorResponse.message ?? "Unknown error");
    }

    return response.json();
  },
};
