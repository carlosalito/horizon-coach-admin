import type { UserListResultEntity } from '@horizon/user/domain/entities/user_list_result_entity';
import {
  userRepositoryToken,
  type ListUsersProps,
  type UserRepository,
} from '@horizon/user/domain/repositories/user_repository';
import { inject, injectable } from 'tsyringe';

@injectable()
export class ListUsersUseCase {
  constructor(
    @inject(userRepositoryToken) private readonly userRepository: UserRepository,
  ) {}

  async call(props: ListUsersProps): Promise<UserListResultEntity> {
    return await this.userRepository.list(props);
  }
}
