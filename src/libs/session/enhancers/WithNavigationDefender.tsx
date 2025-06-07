import { Enhancer } from '#/src/utils/enhance';
import { NavigationDefenderProvider } from './NavigationDefender';

export const WithNavigationDefender: Enhancer = (Component) => (props) => (
  <NavigationDefenderProvider>
    <Component {...props} />
  </NavigationDefenderProvider>
);
