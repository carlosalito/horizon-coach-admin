import type { UserListResultEntity } from '@horizon/user/domain/entities/user_list_result_entity';
import type { UserTeamSummaryEntity } from '@horizon/user/domain/entities/user_team_summary_entity';
import type { UserRole } from '@horizon/user/domain/entities/user_entity';

export const userRepositoryToken = Symbol('UserRepository');

export type UserStatusFilter = 'all' | 'active' | 'inactive';

export type ListUsersProps = {
  page: number;
  pageSize: number;
  role: UserRole;
  search?: string;
  statusFilter?: UserStatusFilter;
};

export type GetUserTeamSummaryProps = {
  role: UserRole;
};

export abstract class UserRepository {
  abstract list(props: ListUsersProps): Promise<UserListResultEntity>;
  abstract getTeamSummary(props: GetUserTeamSummaryProps): Promise<UserTeamSummaryEntity>;
}
