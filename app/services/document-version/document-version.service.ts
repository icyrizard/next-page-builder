import { DocumentVersionSchema } from "@/db/schema/documentVersion.schema";
import { db } from "@/db";
import { eq } from "drizzle-orm";
import { DocumentSchema } from "@/db/schema/document.schema";
import { z } from "zod";

export const insertDocumentVersionSchema = z.object({
  data: z.object({}).catchall(z.any()),
  version: z.number(),
  showNavigation: z.boolean(),
  stickyNavigation: z.boolean(),
});

export type CreateDocumentVersion = z.infer<typeof insertDocumentVersionSchema>;

export class DocumentVersionService {
  async createForDocument(
    documentUuid: string,
    documentVersionSafeParsed: CreateDocumentVersion,
  ) {
    const document = await db.query.DocumentSchema.findFirst({
      where: eq(DocumentSchema.uuid, documentUuid),
    });

    if (!document) {
      return {
        error: {
          code: 404,
          message: `No Document exists with uuid:${documentUuid}`,
        },
      };
    }

    const createData = {
      data: documentVersionSafeParsed.data,
      documentId: document.id,
      version: documentVersionSafeParsed.version + 1,
      hash: "123",
      showNavigation: documentVersionSafeParsed.showNavigation,
      stickyNavigation: documentVersionSafeParsed.stickyNavigation,
    };

    const documentVersionRecords = await db
      .insert(DocumentVersionSchema)
      .values(createData)
      .returning();

    return documentVersionRecords.at(0);
  }

  async findByIdDocumentVersion(id: string) {
    return await db.query.DocumentVersionSchema.findFirst({
      where: eq(DocumentVersionSchema.uuid, id as string),
    });
  }

  async findOne(id: string) {
    return await db.query.DocumentVersionSchema.findFirst({
      where: eq(DocumentVersionSchema.uuid, id as string),
    });
  }
}
