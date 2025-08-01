import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import { createSelectSchema } from "drizzle-zod";
import { DocumentSchema } from "@/db/schema/document.schema";
import { relations, sql } from "drizzle-orm";
import { z } from "zod";
import { UserSchema } from "@/db/schema/user.schema";

export const DocumentVersionSchema = pgTable(
  "documentVersion",
  {
    id: serial("id").primaryKey(),
    uuid: uuid("uuid")
      .default(sql`uuid_generate_v4()`)
      .unique(),
    documentId: serial("documentId")
      .notNull()
      .references(() => DocumentSchema.id, { onDelete: "cascade" }),
    version: integer("version").notNull(),
    showNavigation: boolean("showNavigation").notNull().default(true),
    stickyNavigation: boolean("stickyNavigation").notNull().default(true),
    data: jsonb("data").notNull(),
    hash: text("hash").notNull(),
    createdAt: timestamp("createdAt").defaultNow(),
  },
  (table) => [
    {
      unq: unique().on(table.id, table.hash),
      unq2: unique().on(table.documentId, table.version),
    },
  ],
);

export const documentVersionsRelations = relations(
  DocumentVersionSchema,
  ({ one }) => ({
    document: one(DocumentSchema, {
      fields: [DocumentVersionSchema.documentId],
      references: [DocumentSchema.id],
    }),
  }),
);

export const selectDocumentVersionSchema = createSelectSchema(
  DocumentVersionSchema,
);

export const selectDocumentVersionTransformer =
  selectDocumentVersionSchema.transform((data) => ({
    ...data,
    id: data.id,
    documentId: data.documentId,
    version: data.version,
    data: data.data,
    hash: data.hash,
    createdAt: data.createdAt,
  }));

export type DocumentVersionSelect = z.infer<
  typeof selectDocumentVersionTransformer
>;
