import { ValidationError } from '@horizon/core/domain/errors/validation_error';
import type { TenantEntity } from '@horizon/tenant/domain/entities/tenant_entity';
import {
  tenantRepositoryToken,
  type TenantRepository,
} from '@horizon/tenant/domain/repositories/tenant_repository';
import { inject, injectable } from 'tsyringe';

@injectable()
export class CreateTenantUseCase {
  constructor(
    @inject(tenantRepositoryToken) private readonly tenantRepository: TenantRepository,
  ) {}

  async call(tenant: TenantEntity): Promise<TenantEntity> {
    if (!tenant.isValidForCreation()) {
      throw new ValidationError('Invalid tenant data');
    }

    return await this.tenantRepository.create(tenant);
  }
}
