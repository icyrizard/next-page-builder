import { UserSchema } from "@/db/schema/user.schema";

export class Access {
  constructor(private readonly user: any) {}

  get isAdmin() {
    return this.user.role === "admin";
  }

  get isUser() {
    return this.user.role === "user";
  }

  get rawUser() {
    return this.user;
  }

  get userId() {
    return this.user.id;
  }
}
