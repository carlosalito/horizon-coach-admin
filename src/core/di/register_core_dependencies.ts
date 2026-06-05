import { ApiClient } from '@horizon/core/api/api_client';
import { container } from '@horizon/core/di/container';

export function registerCoreDependencies(): void {
  container.registerSingleton(ApiClient);
}
