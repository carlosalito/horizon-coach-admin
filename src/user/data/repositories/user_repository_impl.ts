import {
  userDataSourceToken,
  type UserDataSource,
} from '@horizon/user/data/data_sources/user_data_source';
import { rethrowAsServiceError } from '@horizon/core/domain/entities/error/rethrow_as_service_error';
import type { UserListResultEntity } from '@horizon/user/domain/entities/user_list_result_entity';
import type { UserTeamSummaryEntity } from '@horizon/user/domain/entities/user_team_summary_entity';
import {
  UserRepository,
  type GetUserTeamSummaryProps,
  type ListUsersProps,
} from '@horizon/user/domain/repositories/user_repository';
import { inject, injectable } from 'tsyringe';

const USER_ERROR_ORIGIN = 'user_error';

@injectable()
export class UserRepositoryImpl extends UserRepository {
  constructor(@inject(userDataSourceToken) private readonly dataSource: UserDataSource) {
    super();
  }

  async list(props: ListUsersProps): Promise<UserListResultEntity> {
    try {
      return await this.dataSource.list(props);
    } catch (error) {
      rethrowAsServiceError({ origin: USER_ERROR_ORIGIN, error });
    }
  }

  async getTeamSummary(props: GetUserTeamSummaryProps): Promise<UserTeamSummaryEntity> {
    try {
      return await this.dataSource.getTeamSummary(props);
    } catch (error) {
      rethrowAsServiceError({ origin: USER_ERROR_ORIGIN, error });
    }
  }
}
