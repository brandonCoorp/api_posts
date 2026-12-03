import { HttpStatus } from '@nestjs/common';
import type { ValidationError } from 'class-validator';
import {
  AppException,
  type FieldValidationError,
} from '../exceptions/custom-api-response.exception';
import { ApiErrorCode } from '../../shared/enums/api-error.enum';

function describeValidationErrors(errors: ValidationError[], parent = ''): FieldValidationError[] {
  return errors.flatMap((error) => {
    const field = parent ? parent + '.' + error.property : error.property;
    const details = Object.entries(error.constraints ?? {}).map(([rule, message]) => {
      const context = error.contexts?.[rule] as { limit?: unknown } | undefined;
      const limit = context?.limit;
      return { field, rule, message, ...(typeof limit === 'number' ? { limit } : {}) };
    });

    return [...details, ...describeValidationErrors(error.children ?? [], field)];
  });
}

export function createValidationException(errors: ValidationError[]): AppException {
  const details = describeValidationErrors(errors);
  return new AppException(
    ApiErrorCode.VALIDATION_ERROR,
    details.map(({ field, message }) => field + ': ' + message),
    HttpStatus.BAD_REQUEST,
    details,
  );
}
