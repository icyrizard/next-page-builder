import { db } from "@/db";
import { UserSchema } from "@/db/schema/user.schema";
import { eq } from "drizzle-orm";
import { ApiInternalError } from "@/app/api/errors/api-internal.error";
import { Access } from "@/app/services/auth/access";
import { injectable } from "inversify";

@injectable()
export class AuthService {
  async getAccess(userSub: string): Promise<Access> {
    const user = await db.query.UserSchema.findFirst({
      where: eq(UserSchema.sub, userSub),
    });

    if (!user) {
      throw new ApiInternalError("userNotFound", {
        code: 404,
        message: "User not found",
      });
    }

    return new Access(user);
  }
}
