import { UserSchema } from "@/db/schema/user.schema";
import { db } from "@/db";
import { eq } from "drizzle-orm";
import {
  UserInsert,
  UserSelectSchema,
} from "@/app/services/user/user-service.types";

export class UserService {
  async create(userInsertSafeParsed: UserInsert) {
    const createData = {
      ...userInsertSafeParsed,
      active: true,
    } satisfies UserInsert;

    const userRecord = await db
      .insert(UserSchema)
      .values(createData)
      .returning();

    return UserSelectSchema.parse(userRecord.at(0));
  }

  async findOneBySub(sub: string) {
    const user = await db.query.UserSchema.findFirst({
      where: eq(UserSchema.sub, sub as string),
    });

    return user;
  }
}
