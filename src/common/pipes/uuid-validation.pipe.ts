import { Injectable, PipeTransform, HttpStatus } from '@nestjs/common';

//ERRORS
import { AppException } from '../exceptions/custom-api-response.exception';

//ENUMS
import { ApiErrorCode } from '../../shared/enums/api-error.enum';

@Injectable()
export class UUIDValidationPipe implements PipeTransform<string> {
  constructor(private readonly fieldName: string = 'ID') {}

  transform(value: string): string {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!uuidRegex.test(value)) {
      throw new AppException(
        ApiErrorCode.VALIDATION_ERROR,
        `Invalid ${this.fieldName}. A valid UUID is required`,
        HttpStatus.BAD_REQUEST,
      );
    }

    return value;
  }
}
