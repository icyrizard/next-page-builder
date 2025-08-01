type ErrorType = {
  message: string;
  error?: object;
};

export class ApiInternalError extends Error {
  constructor(
    errorKey: string,
    private readonly error: object,
  ) {
    super(errorKey);

    this.name = "ApiInternalError";
  }
}
