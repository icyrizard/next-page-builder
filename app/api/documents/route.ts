import {
  DocumentSelect,
  insertDocumentSchema,
} from "@/db/schema/document.schema";
import { ApiError } from "@/app/types/ApiError.type";
import { NextResponse } from "next/server";
import { auth } from "@/app/(admin)/auth";
import { DocumentService } from "@/app/services/document/document.service";
import { getService } from "@/app/ioc/helpers";
import { AuthService } from "@/app/services/auth/auth.service";
import { NextAuthRequest } from "next-auth";

export type DocumentApiListResponse = {
  meta?: {
    total: number;
  };
  data?: DocumentSelect[];
  error?: Error;
};

export type DocumentApiMutateResponse = {
  data?: DocumentSelect;
  error?: ApiError;
};

export const GET = auth(async (req: NextAuthRequest) => {
  if (!req.auth) {
    return NextResponse.json(
      {
        error: {
          message: "Unauthorized",
        },
      },
      {
        status: 401,
      },
    );
  }

  const session = req.auth;
  const authService = getService(AuthService);
  const access = await authService.getAccess(session.sub);

  const documentService = getService(DocumentService);
  const { records, count } = await documentService.findMany(access.userId);

  return NextResponse.json({
    meta: {
      total: count,
    },
    data: records,
  });
}) as any;

export const POST = auth(async function POST(req: NextAuthRequest) {
  if (!req.auth) {
    return NextResponse.json(
      {
        error: {
          message: "Unauthorized",
        },
      },
      {
        status: 401,
      },
    );
  }

  const session = req.auth;

  const authService = getService(AuthService);
  const documentService = getService(DocumentService);

  const body = await req.json();

  const parsed = insertDocumentSchema.safeParse(body);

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

  const access = await authService.getAccess(session.sub);

  const document = await documentService.create(access.userId, parsed.data);

  return NextResponse.json(document);
}) as any;
