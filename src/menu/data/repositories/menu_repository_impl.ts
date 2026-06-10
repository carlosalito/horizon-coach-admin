import { MenuDataSource } from '@horizon/menu/data/data_sources/menu_data_source';
import { MenuRepository } from '@horizon/menu/domain/repositories/menu_repository';
import { inject, injectable } from 'tsyringe';
import { menuDataSourceToken } from '@horizon/menu/data/data_sources/menu_data_source';

@injectable()
export class MenuRepositoryImpl extends MenuRepository {
  constructor(@inject(menuDataSourceToken) private readonly dataSource: MenuDataSource) {
    super();
  }
}
