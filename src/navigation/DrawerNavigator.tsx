import CreateRecepcionistaScreen from '@/screens/CreateRecepcionistaScreen';
import EditRecepcionistaScreen from '@/screens/EditRecepcionistaScreen';
import RecepcionistasScreen, { Recepcionista } from '@/screens/RecepcionistasScreen';
import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawerContent from '../components/CustomDrawerContent';
import HomeScreen from '../screens/HomeScreen';

export type DrawerParamList = {
  Home: undefined;
  Recepcionistas: undefined;
  CreateRecepcionista: undefined;
  EditRecepcionista: { recepcionista: Recepcionista };
};

const Drawer = createDrawerNavigator<DrawerParamList>();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerActiveTintColor: '#4B7BE5',
        drawerLabelStyle: { marginLeft: 0, fontSize: 16 },
        drawerStyle: { backgroundColor: '#fff', width: 250 },
        headerStyle: { backgroundColor: '#4B7BE5' },
        headerTintColor: '#fff',
      }}
    >
        <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color}  />,
          title: 'Início',
        }}
      />

      <Drawer.Screen
        name="Recepcionistas"
        component={RecepcionistasScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="id-card-outline" size={size} color={color} />,
          title: 'Recepcionistas',
        }}
      />
      <Drawer.Screen
        name="CreateRecepcionista"
        component={CreateRecepcionistaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo recepcionista' }}
      />
      <Drawer.Screen
        name="EditRecepcionista"
        component={EditRecepcionistaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar recepcionista' }}
      />

    </Drawer.Navigator>  
  );
};

export default DrawerNavigator;
