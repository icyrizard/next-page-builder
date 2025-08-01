import {
  boolean,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const UserSchema = pgTable("user", {
  id: serial("id").primaryKey(),
  uuid: uuid("uuid")
    .default(sql`uuid_generate_v4()`)
    .unique(),
  sub: text("sub").notNull(),
  provider: text("provider").notNull(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  active: boolean("active").notNull().default(true),
  emailVerified: boolean("emailVerified").notNull().default(false),
  createdAt: text("createdAt").notNull().default("now()"),
  updatedAt: timestamp("updatedAt")
    .notNull()
    .$onUpdate(() => new Date()),
});
