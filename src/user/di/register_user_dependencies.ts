import { container } from '@horizon/core/di/container';
import { userDataSourceToken } from '@horizon/user/data/data_sources/user_data_source';
import { UserDataSourceImpl } from '@horizon/user/data/data_sources/user_data_source_impl';
import { UserRepositoryImpl } from '@horizon/user/data/repositories/user_repository_impl';
import { userRepositoryToken } from '@horizon/user/domain/repositories/user_repository';
import { GetUserTeamSummaryUseCase } from '@horizon/user/domain/use-cases/get_user_team_summary_use_case';
import { ListUsersUseCase } from '@horizon/user/domain/use-cases/list_users_use_case';

export function registerUserDependencies(): void {
  container.register(userDataSourceToken, UserDataSourceImpl);
  container.register(userRepositoryToken, UserRepositoryImpl);
  container.register(ListUsersUseCase, ListUsersUseCase);
  container.register(GetUserTeamSummaryUseCase, GetUserTeamSummaryUseCase);
}
