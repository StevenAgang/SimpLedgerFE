import { ErrorResponse } from '../interfaces/apiResponse/error-reponse';

export class GlobalErrorHandler {
  constructor(public originalError?: any) {}
}

export class UnauthorizeError extends GlobalErrorHandler {
  constructor(public unauthorize?: any) {
    super(unauthorize);
  }
}

export class BadRequestError extends GlobalErrorHandler {
  constructor(public badRequest?: any) {
    super(badRequest);
  }
}
