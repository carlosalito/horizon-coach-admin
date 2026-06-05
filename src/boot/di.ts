import { boot } from 'quasar/wrappers';
import 'reflect-metadata';
import { registerAppDependencies } from '@horizon/core/di/register_app_dependencies';

export default boot(() => {
  registerAppDependencies();
});
