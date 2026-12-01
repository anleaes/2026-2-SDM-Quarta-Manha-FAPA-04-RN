import DrawerNavigator from '@/navigation/DrawerNavigator';
import { NavigationContainer } from '@react-navigation/native';

const App = () => (
  <NavigationContainer>
    <DrawerNavigator />
  </NavigationContainer>
);

export default App;
//registerRootComponent(App);
