import { z } from "zod";
import { createSelectSchema } from "drizzle-zod";
import { DocumentSchema } from "@/db/schema/document.schema";

export const UserInsertSchema = z.object({
  email: z.string().email(),
  username: z.string(),
  provider: z.string(),
  sub: z.string(),
  active: z.boolean().optional(),
});

export type UserInsert = z.infer<typeof UserInsertSchema>;
export const rawUserSelectSchema = createSelectSchema(DocumentSchema);
export const UserSelectSchema = rawUserSelectSchema.extend({
  id: z.number(),
  email: z.string(),
  username: z.string(),
  provider: z.string(),
  sub: z.string(),
  active: z.boolean(),
});

type UserSelect = z.infer<typeof UserSelectSchema>;
