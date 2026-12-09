import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';
import type { ErrorDetail, ErrorResponse } from '@repo/shared';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let details: ErrorDetail[] | undefined;

    // Handle NestJS HTTP exceptions
    if (exception instanceof HttpException) {
      status = exception.getStatus();

      const body = exception.getResponse();

      if (typeof body === 'string') {
        message = body;
      } else if (typeof body === 'object' && body !== null) {
        const error = body as {
          message?: string | string[];
          details?: ErrorDetail[];
        };

        if (typeof error.message === 'string') {
          message = error.message;
        } else if (Array.isArray(error.message)) {
          message = 'Validation failed';
          details = error.message.map((item) => ({
            message: item,
          }));
        }

        if (Array.isArray(error.details)) {
          details = error.details;
        }
      }
    }

    // Handle PostgreSQL errors (Drizzle ORM)
    else if (
      typeof exception === 'object' &&
      exception !== null &&
      'code' in exception &&
      typeof exception.code === 'string'
    ) {
      const postgresErrors: Record<
        string,
        { status: HttpStatus; message: string }
      > = {
        '23505': {
          status: HttpStatus.CONFLICT,
          message: 'A record with this value already exists.',
        },
        '23503': {
          status: HttpStatus.BAD_REQUEST,
          message: 'The operation references an invalid record.',
        },
        '23502': {
          status: HttpStatus.BAD_REQUEST,
          message: 'A required field is missing.',
        },
        '40001': {
          status: HttpStatus.CONFLICT,
          message: 'A concurrent update occurred. Please retry.',
        },
      };

      const error = postgresErrors[exception.code];

      if (error) {
        status = error.status;
        message = error.message;
      } else {
        this.logger.error(
          `Unhandled PostgreSQL error: ${exception.code}`,
          exception instanceof Error ? exception.stack : undefined,
        );
      }
    }

    // Handle unexpected errors
    else {
      this.logger.error(
        'Unhandled exception',
        exception instanceof Error ? exception.stack : String(exception),
      );
    }

    const errorResponse: ErrorResponse = {
      success: false,
      error: {
        message,
        ...(details?.length ? { details } : {}),
      },
    };

    response.status(status).json(errorResponse);
  }
}
