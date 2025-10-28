export class CustomError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly message: string,
    public readonly information: string,
    public readonly data: any
  ) {
    super(message);
  }

  static badRequest(message: string, information: string, data?: any) {
    return new CustomError(400, message, information, data);
  }

  static unauthorized(message: string, information: string, data?: any) {
    return new CustomError(401, message, information, data);
  }

  static forbidden(message: string, information: string, data?: any) {
    return new CustomError(403, message, information, data);
  }

  static notFound(message: string, information: string, data?: any) {
    return new CustomError(404, message, information, data);
  }

  static internalServer(message: string, information: string, data?: any) {
    return new CustomError(500, message, information, data);
  }

  static badRequestZod(message: string, information: string, data?: any) {
    return new CustomError(400, message, information, data);
  }
}
