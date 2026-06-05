import { ServiceError } from '@horizon/core/domain/entities/error/service_error';
import { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';

export type RethrowAsServiceErrorProps = {
  origin: string;
  error: unknown;
};

export function rethrowAsServiceError(props: RethrowAsServiceErrorProps): never {
  const { origin, error } = props;

  if (error instanceof ServiceError) {
    throw error;
  }

  throw new ServiceError({
    origin,
    message: AppExceptions.unknown,
    error,
  });
}
