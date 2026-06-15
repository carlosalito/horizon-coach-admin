import { BaseEntity } from '@horizon/core/domain/base_entity';
import { UserEntity } from '@horizon/user/domain/entities/user_entity';

export class UserListResultEntity extends BaseEntity {
  items: UserEntity[] = [];
  total = 0;
  page = 1;
  pageSize = 5;
  totalPages = 0;

  constructor(data?: Partial<UserListResultEntity>) {
    super();
    Object.assign(this, data);
  }

  static fromJson(json: Record<string, unknown>): UserListResultEntity {
    const items = Array.isArray(json['items'])
      ? json['items'].map((item: Record<string, unknown>) => UserEntity.fromJson(item))
      : [];

    return new UserListResultEntity({
      items,
      total: (json['total'] as number | undefined) ?? items.length,
      page: (json['page'] as number | undefined) ?? 1,
      pageSize: (json['page_size'] as number | undefined) ?? (json['pageSize'] as number | undefined) ?? 5,
      totalPages: (json['total_pages'] as number | undefined) ?? (json['totalPages'] as number | undefined) ?? 1,
    });
  }
}
