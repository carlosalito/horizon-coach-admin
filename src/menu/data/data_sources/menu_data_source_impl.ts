import type { ApiClient } from '@horizon/core/api/api_client';
import { MenuDataSource } from '@horizon/menu/data/data_sources/menu_data_source';
import { injectable } from 'tsyringe';

@injectable()
export class MenuDataSourceImpl extends MenuDataSource {
  constructor(private readonly api: ApiClient) {
    super();
  }
}
