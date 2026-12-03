import { HttpException, HttpStatus } from '@nestjs/common';

//ENUMS
import { ApiErrorCode } from '../../shared/enums/api-error.enum';

export interface FieldValidationError {
  field: string;
  rule: string;
  message: string;
  limit?: number;
}

export class AppException extends HttpException {
  constructor(
    code: ApiErrorCode,
    message: string | string[],
    status: HttpStatus,
    details?: FieldValidationError[],
  ) {
    super(
      { code, message: Array.isArray(message) ? message : [message], ...(details && { details }) },
      status,
    );
  }
}
