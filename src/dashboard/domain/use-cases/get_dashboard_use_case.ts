import type { DashboardEntity } from '@horizon/dashboard/domain/entities/dashboard_entity';
import {
  dashboardRepositoryToken,
  type DashboardRepository,
} from '@horizon/dashboard/domain/repositories/dashboard_repository';
import { inject, injectable } from 'tsyringe';

@injectable()
export class GetDashboardUseCase {
  constructor(
    @inject(dashboardRepositoryToken) private readonly dashboardRepository: DashboardRepository,
  ) {}

  async call(): Promise<DashboardEntity> {
    return await this.dashboardRepository.getDashboard();
  }
}
