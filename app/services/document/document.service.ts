import { DocumentVersionSchema } from "@/db/schema/documentVersion.schema";
import { db } from "@/db";
import { and, count, desc, eq, sql } from "drizzle-orm";
import {
  CreateDocument,
  DocumentSchema,
  DocumentSelect,
  documentSelectTransformer,
  updateDocumentSchema,
} from "@/db/schema/document.schema";
import { ApiError } from "@/app/types/ApiError.type";
import { injectable } from "inversify";
import { ApiInternalError } from "@/app/api/errors/api-internal.error";
import { z } from "zod";

export type DocumentWhere = Array<ReturnType<typeof and> | any>;
export type UpdateDocument = z.infer<typeof updateDocumentSchema>;

// export const documentFindManySchema = rawDocumentSelectSchema.extend({
//   document: z.object({}).catchall(z.any()),
//   latestVersion: z.object({}).catchall(z.any()),
// });

// export const documentFindManyTransformer = documentFindManySchema.transform(
//   (data) => {
//     return {
//       ...data.document,
//       latestVersion: data.latestVersion,
//     };
//   },
// );

@injectable()
export class DocumentService {
  async create(userId: number, documentSafeParsed: CreateDocument) {
    const insertValues = {
      ...documentSafeParsed,
      userId: userId,
    };

    const documentRecords = await db
      .insert(DocumentSchema)
      .values(insertValues)
      .returning();

    if (!documentRecords || !documentRecords?.at(0)) {
      throw new ApiInternalError("insertFailed", {
        code: 500,
        message: "Unable to create Document due to a database error",
      });
    }

    await db.insert(DocumentVersionSchema).values({
      documentId: documentRecords!.at(0)!.id!,
      version: 1,
      data: insertValues.documentVersionData ?? {},
      hash: "",
    });

    return documentRecords.at(0);
  }

  async deleteDocument(id: string) {
    return db.delete(DocumentSchema).where(eq(DocumentSchema.uuid, id));
  }

  async findMany(
    userId: number,
    whereConditions?: DocumentWhere,
  ): Promise<{ records: any; count: number }> {
    const recordCount = await db
      .select({ count: count() })
      .from(DocumentSchema);

    const maxVersionSub = db
      .select({
        documentId: DocumentVersionSchema.documentId,
        maxId: sql<number>`max(${DocumentVersionSchema.id})`.as("maxId"),
      })
      .from(DocumentVersionSchema)
      .groupBy(DocumentVersionSchema.documentId)
      .as("maxVersionPerDoc");

    const select = {
      document: {
        id: DocumentSchema.uuid,
        description: DocumentSchema.description,
        name: DocumentSchema.name,
        isHome: DocumentSchema.isHome,
        slug: DocumentSchema.slug,
        createdAt: DocumentSchema.createdAt,
        updatedAt: DocumentSchema.updatedAt,
      },
      ...(whereConditions && whereConditions.length > 0
        ? {
            latestVersion: {
              id: DocumentVersionSchema.id,
              version: DocumentVersionSchema.version,
              data: DocumentVersionSchema.data,
              hash: DocumentVersionSchema.hash,
              createdAt: DocumentVersionSchema.createdAt,
            },
          }
        : {}),
    };

    let query = db
      .select(select)
      .from(DocumentSchema)
      .where(
        and(
          eq(DocumentSchema.isPartial, false),
          eq(DocumentSchema.userId, userId),
        ),
      );

    if (whereConditions && whereConditions.length > 0) {
      query
        .leftJoin(
          maxVersionSub,
          and(eq(maxVersionSub.documentId, DocumentSchema.id)),
        )
        .leftJoin(
          DocumentVersionSchema,
          and(eq(DocumentVersionSchema.documentId, DocumentSchema.id)),
        );

      // @ts-ignore
      query = query.where(and(...whereConditions));
    } else {
    }

    const documentRecords = await query;

    const data = documentRecords.map((document) => {
      return {
        ...document.document,
        latestVersion: document.latestVersion,
      };
    });

    return {
      count: recordCount as unknown as number,
      records: data,
    };
  }

  async findByOne(
    field: keyof typeof DocumentSchema,
    value: string | boolean,
  ): Promise<{ record?: DocumentSelect; error?: ApiError }> {
    const document = await db.query.DocumentSchema.findFirst({
      // @ts-ignore
      where: eq(DocumentSchema[field], value as string),
      with: {
        documentVersions: {
          orderBy: desc(DocumentVersionSchema.createdAt),
          limit: 1,
          columns: {
            id: true,
            uuid: true,
            data: true,
            createdAt: true,
            showNavigation: true,
            stickyNavigation: true,
          },
        },
      },
    });

    const documentTransformed = documentSelectTransformer.safeParse(document);

    if (!documentTransformed.success) {
      return {
        error: {
          message: "Document not found",
          code: 404,
        },
      };
    }

    return {
      record: documentTransformed.data,
    };
  }

  async findById(id: string) {
    return db.query.DocumentSchema.findFirst({
      where: eq(DocumentSchema.uuid, id as string),
      with: {
        documentVersions: {
          orderBy: desc(DocumentVersionSchema.createdAt),
          limit: 1,
          columns: {
            id: true,
            uuid: true,
            data: true,
            createdAt: true,
            showNavigation: true,
            stickyNavigation: true,
          },
        },
      },
    });
  }

  async update(id: string, updateDocumentSafeParsed: UpdateDocument) {
    const document = await db
      .update(DocumentSchema)
      .set(updateDocumentSafeParsed)
      .where(eq(DocumentSchema.uuid, id))
      .returning();

    return document.at(0);
  }
}
