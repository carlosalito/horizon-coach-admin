import type { UserTeamSummaryEntity } from '@horizon/user/domain/entities/user_team_summary_entity';
import {
  userRepositoryToken,
  type GetUserTeamSummaryProps,
  type UserRepository,
} from '@horizon/user/domain/repositories/user_repository';
import { inject, injectable } from 'tsyringe';

@injectable()
export class GetUserTeamSummaryUseCase {
  constructor(
    @inject(userRepositoryToken) private readonly userRepository: UserRepository,
  ) {}

  async call(props: GetUserTeamSummaryProps): Promise<UserTeamSummaryEntity> {
    return await this.userRepository.getTeamSummary(props);
  }
}
