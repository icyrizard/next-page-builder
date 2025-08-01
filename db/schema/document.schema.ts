import {
  boolean,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";
import { DocumentVersionSchema } from "@/db/schema/documentVersion.schema";

export const DocumentSchema = pgTable("document", {
  id: serial("id").primaryKey(),
  uuid: uuid("uuid")
    .default(sql`uuid_generate_v4()`)
    .unique(),
  name: text("name").notNull(),
  slug: text("slug"),
  userId: serial("userId"),
  isHome: boolean("isHome").notNull().default(false),
  description: text("description"),
  isPartial: boolean("isPartial").notNull().default(false),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt")
    .notNull()
    .$onUpdate(() => new Date()),
});

export const documentsRelations = relations(
  DocumentSchema,
  ({ one, many }) => ({
    documentVersions: many(DocumentVersionSchema), // One document has many versions
  }),
);

export const rawDocumentSelectSchema = createSelectSchema(DocumentSchema);

export const selectDocumentSchema = createSelectSchema(DocumentSchema).extend({
  documentVersions: z.array(
    z.object({
      id: z.number(),
      uuid: z.string(),
      createdAt: z.date(),
      data: z.object({}).catchall(z.any()),
      showNavigation: z.boolean(),
      stickyNavigation: z.boolean(),
    }),
  ),
});

export const documentSelectTransformer = selectDocumentSchema.transform(
  (data) => ({
    ...data,
    id: data.uuid,
    description: data.description || "",
    name: data.name || "",
    isHome: data.isHome,
    slug: data.slug || "",
    currentVersionId: data.documentVersions?.[0]?.uuid,
    documentVersions: data.documentVersions,
  }),
);

export type DocumentSelect = z.infer<typeof documentSelectTransformer>;

export const insertDocumentSchema = createInsertSchema(DocumentSchema, {
  name: z.string(),
  description: z.string().optional(),
  slug: z.string().optional(),
  isHome: z.boolean().optional(),
  updatedAt: z.preprocess((arg) => {
    if (typeof arg === "string" || arg instanceof Date) {
      const parsedDate = new Date(arg);
      return isNaN(parsedDate.getTime()) ? undefined : parsedDate;
    }
    return undefined;
  }, z.date().optional()),
}).extend({
  documentVersionData: z.object({}).catchall(z.any()).optional(),
});

export const updateDocumentSchema = insertDocumentSchema
  .pick({
    name: true,
    slug: true,
    isHome: true,
  })
  .strip();

export type CreateDocument = z.infer<typeof insertDocumentSchema>;
