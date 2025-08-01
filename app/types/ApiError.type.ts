import { ZodError } from "zod";

export type ApiError = {
  code?: number;
  message?: string;
  errors?: ZodError;
};
