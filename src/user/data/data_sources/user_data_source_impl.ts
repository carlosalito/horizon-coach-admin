import {
  buildMockUserListResult,
  buildMockUserTeamSummary,
} from '@horizon/user/data/data_sources/user_mock_data';
import { UserDataSource } from '@horizon/user/data/data_sources/user_data_source';
import { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';
import { ServiceError } from '@horizon/core/domain/entities/error/service_error';
import type { UserListResultEntity } from '@horizon/user/domain/entities/user_list_result_entity';
import type { UserTeamSummaryEntity } from '@horizon/user/domain/entities/user_team_summary_entity';
import type {
  GetUserTeamSummaryProps,
  ListUsersProps,
} from '@horizon/user/domain/repositories/user_repository';
import { injectable } from 'tsyringe';

const USER_ERROR_ORIGIN = 'user_error';

@injectable()
export class UserDataSourceImpl extends UserDataSource {
  async list(props: ListUsersProps): Promise<UserListResultEntity> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      return buildMockUserListResult(props);
    } catch (error) {
      if (error instanceof ServiceError) {
        throw error;
      }

      console.error('[UserDataSourceImpl.list]', error);

      throw new ServiceError({
        origin: USER_ERROR_ORIGIN,
        message: AppExceptions.userListFailed,
        statusCode: 500,
        error,
      });
    }
  }

  async getTeamSummary(props: GetUserTeamSummaryProps): Promise<UserTeamSummaryEntity> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      return buildMockUserTeamSummary(props);
    } catch (error) {
      if (error instanceof ServiceError) {
        throw error;
      }

      console.error('[UserDataSourceImpl.getTeamSummary]', error);

      throw new ServiceError({
        origin: USER_ERROR_ORIGIN,
        message: AppExceptions.userListFailed,
        statusCode: 500,
        error,
      });
    }
  }
}
