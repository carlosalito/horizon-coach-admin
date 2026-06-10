import { MenuItemEntity } from '@horizon/menu/domain/entities/menu_item_entity';
import { UserMenuItemEntity } from '@horizon/menu/domain/entities/user_menu_item_entity';
import { injectable } from 'tsyringe';

export type GetAuthenticatedMenuUseCaseProps = {
  userPermissions: string[];
};

export type GetAuthenticatedMenuUseCaseResult = {
  menuItems: MenuItemEntity[];
  userMenuItems: UserMenuItemEntity[];
};

@injectable()
export class GetAuthenticatedMenuUseCase {
  call(props: GetAuthenticatedMenuUseCaseProps): GetAuthenticatedMenuUseCaseResult {
    return {
      menuItems: MenuItemEntity.filterByPermissions(
        MenuItemEntity.authenticatedItems(),
        props.userPermissions,
      ),
      userMenuItems: UserMenuItemEntity.filterByPermissions(
        UserMenuItemEntity.authenticatedItems(),
        props.userPermissions,
      ),
    };
  }
}
