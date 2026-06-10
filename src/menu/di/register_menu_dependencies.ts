import { container } from '@horizon/core/di/container';
import { menuDataSourceToken } from '@horizon/menu/data/data_sources/menu_data_source';
import { MenuDataSourceImpl } from '@horizon/menu/data/data_sources/menu_data_source_impl';
import { MenuRepositoryImpl } from '@horizon/menu/data/repositories/menu_repository_impl';
import { menuRepositoryToken } from '@horizon/menu/domain/repositories/menu_repository';
import { GetAuthenticatedMenuUseCase } from '@horizon/menu/domain/use-cases/get_authenticated_menu_use_case';

export function registerMenuDependencies(): void {
  container.register(menuDataSourceToken, MenuDataSourceImpl);
  container.register(menuRepositoryToken, MenuRepositoryImpl);
  container.register(GetAuthenticatedMenuUseCase, GetAuthenticatedMenuUseCase);
}
