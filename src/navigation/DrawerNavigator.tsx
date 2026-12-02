import CreateRecepcionistaScreen from '@/screens/CreateRecepcionistaScreen';
import EditRecepcionistaScreen from '@/screens/EditRecepcionistaScreen';
import RecepcionistasScreen, { Recepcionista } from '@/screens/RecepcionistasScreen';
import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawerContent from '../components/CustomDrawerContent';
import CreateEspecialidadeScreen from '../screens/CreateEspecialidadeScreen';
import CreateProfissionalSaudeScreen from '../screens/CreateProfissionalSaudeScreen';
import EditEspecialidadeScreen from '../screens/EditEspecialidadeScreen';
import EditProfissionalSaudeScreen from '../screens/EditProfissionalSaudeScreen';
import EspecialidadesScreen, { Especialidade } from '../screens/EspecialidadesScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfissionaisSaudeScreen from '../screens/ProfissionaisSaudeScreen';

export type DrawerParamList = {
  Home: undefined;
  Recepcionistas: undefined;
  CreateRecepcionista: undefined;
  EditRecepcionista: { recepcionista: Recepcionista };
  Especialidades: undefined;
  CreateEspecialidade: undefined;
  EditEspecialidade: { especialidade: Especialidade };
  ProfissionaisSaude: undefined;
  CreateProfissionalSaude: undefined;
  EditProfissionalSaude: { profissional_saude: any };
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
      <Drawer.Screen
        name="Especialidades"
        component={EspecialidadesScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="medkit-outline" size={size} color={color} />,
          title: 'Especialidades',
        }}
      />
      <Drawer.Screen
        name="CreateEspecialidade"
        component={CreateEspecialidadeScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Nova especialidade' }}
      />
      <Drawer.Screen
        name="EditEspecialidade"
        component={EditEspecialidadeScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar especialidade' }}
      />

      <Drawer.Screen
        name="ProfissionaisSaude"
        component={ProfissionaisSaudeScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
          title: 'Profissional de saude',
        }}
      />
      <Drawer.Screen
        name="CreateProfissionalSaude"
        component={CreateProfissionalSaudeScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo Profissional de saude' }}
      />
      <Drawer.Screen
        name="EditProfissionalSaude"
        component={EditProfissionalSaudeScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar Profissional de saude' }}
      />

      
    </Drawer.Navigator>  
  );
};

export default DrawerNavigator;
