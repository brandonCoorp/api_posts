import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private ensureArray(message: unknown): string[] {
    if (Array.isArray(message))
      return message.filter((item): item is string => typeof item === 'string');

    if (typeof message === 'string') return [message];

    return ['Unexpected error'];
  }

  catch(exception: unknown, host: ArgumentsHost) {
    const httpContext = host.switchToHttp();
    const httpResponse = httpContext.getResponse<Response>();

    console.error(
      '[ERROR] [GlobalExceptionFilter]',
      exception instanceof Error ? exception.message : 'Unknown error',
      exception instanceof Error ? exception.stack : undefined,
    );

    if (exception instanceof HttpException) {
      const errorResponse = exception.getResponse();
      const errorObject =
        typeof errorResponse === 'object' && errorResponse !== null
          ? (errorResponse as Record<string, unknown>)
          : null;
      const statusCode = exception.getStatus();

      if (errorObject && 'code' in errorObject) {
        return httpResponse.status(statusCode).json({
          code: errorObject['code'],
          message: this.ensureArray(errorObject['message']),
          ...(Array.isArray(errorObject.details) && { details: errorObject.details }),
        });
      }

      if (errorObject) {
        return httpResponse.status(statusCode).json({
          code: 'VALIDATION_ERROR',
          message: this.ensureArray(errorObject['message']),
        });
      }

      return httpResponse.status(statusCode).json({
        code: 'BAD_REQUEST',
        message: errorResponse,
      });
    }

    return httpResponse.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      code: 'INTERNAL_ERROR',
      message: ['Unexpected error occurred'],
    });
  }
}
