import { boot } from 'quasar/wrappers';
import { themeManager } from '@horizon/core/presentation/theme/theme_manager';

export default boot(() => {
  themeManager.apply();
});
