import { DocumentSelect, CreateDocument } from "@/db/schema/document.schema";
import { UpdateMutate } from "@/app/types/mutate.type";
import {
  DocumentApiListResponse,
  DocumentApiMutateResponse,
} from "@/app/api/documents/route";
import { ApiError } from "@/app/types/ApiError.type";
import { UpdateDocument } from "@/app/services/document/document.service";

export const documentService = {
  getDocuments: async (query: {}): Promise<DocumentApiListResponse> => {
    const queryStr = new URLSearchParams(query).toString();

    const response = await fetch(`/api/documents?${queryStr}`);

    return response.json();
  },
  createDocument: async (
    documentCreate: CreateDocument,
  ): Promise<DocumentApiMutateResponse> => {
    const data = await fetch("/api/documents", {
      method: "POST",
      body: JSON.stringify(documentCreate),
      headers: {
        "Content-Type": "application/json",
      },
    });

    return data.json();
  },
  updateDocument: async (
    documentUpdate: UpdateMutate<UpdateDocument>,
  ): Promise<DocumentApiMutateResponse> => {
    const data = await fetch(`/api/documents/${documentUpdate.id}`, {
      method: "PUT",
      body: JSON.stringify(documentUpdate),
      headers: {
        "Content-Type": "application/json",
      },
    });

    return data.json();
  },
  getDocumentById: async (id: string): Promise<DocumentSelect> => {
    const response = await fetch(`/api/documents/${id}`);

    if (!response.ok) {
      const errorResponse: ApiError = await response.json();
      throw new Error(errorResponse.message ?? "Unknown error");
    }

    return response.json();
  },
  getDocumentBySlug: async (
    slug: string | undefined,
  ): Promise<DocumentSelect> => {
    let response;

    if (slug) {
      response = await fetch(`/api/documents?slug=${slug}`);
    } else {
      response = await fetch(`/api/documents?isHome=true`);
    }

    if (!response.ok) {
      const errorResponse: ApiError = await response.json();
      throw new Error(errorResponse.message ?? "Unknown error");
    }

    return response.json();
  },
  deleteDocument: async (id: string): Promise<DocumentSelect> => {
    const response = await fetch(`/api/documents/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const errorResponse: ApiError = await response.json();
      throw new Error(errorResponse.message ?? "Unknown error");
    }

    return response.json();
  },
};
