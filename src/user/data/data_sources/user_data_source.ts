import type { UserListResultEntity } from '@horizon/user/domain/entities/user_list_result_entity';
import type { UserTeamSummaryEntity } from '@horizon/user/domain/entities/user_team_summary_entity';
import type {
  GetUserTeamSummaryProps,
  ListUsersProps,
} from '@horizon/user/domain/repositories/user_repository';

export const userDataSourceToken = Symbol('UserDataSource');

export abstract class UserDataSource {
  abstract list(props: ListUsersProps): Promise<UserListResultEntity>;
  abstract getTeamSummary(props: GetUserTeamSummaryProps): Promise<UserTeamSummaryEntity>;
}
