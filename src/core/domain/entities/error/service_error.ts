import type { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';

export type ServiceErrorProps = {
  origin: string;
  message: AppExceptions;
  statusCode?: number;
  error?: unknown;
};

export class ServiceError extends Error {
  override readonly message: AppExceptions;
  readonly origin: string;
  readonly statusCode: number | undefined;
  readonly error: unknown;

  constructor(props: ServiceErrorProps) {
    super(props.message);
    this.name = 'ServiceError';
    this.message = props.message;
    this.origin = props.origin;
    this.statusCode = props.statusCode;
    this.error = props.error;
  }
}
