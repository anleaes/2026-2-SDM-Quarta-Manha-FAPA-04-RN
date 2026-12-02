import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawerContent from '../components/CustomDrawerContent';
import HomeScreen from '../screens/HomeScreen';

import CreateEspecialidadeScreen from '../screens/CreateEspecialidadeScreen';
import EditEspecialidadeScreen from '../screens/EditEspecialidadeScreen';
import EspecialidadesScreen, { Especialidade } from '../screens/EspecialidadesScreen';

import CreateRecepcionistaScreen from '../screens/CreateRecepcionistaScreen';
import EditRecepcionistaScreen from '../screens/EditRecepcionistaScreen';
import RecepcionistasScreen, { Recepcionista } from '../screens/RecepcionistasScreen';

import CreateProfissionalSaudeScreen from '../screens/CreateProfissionalSaudeScreen';
import EditProfissionalSaudeScreen from '../screens/EditProfissionalSaudeScreen';
import ProfissionaisSaudeScreen, { Profissional_saude } from '../screens/ProfissionaisSaudeScreen';

import CreatePacienteScreen from '../screens/CreatePacienteScreen';
import EditPacienteScreen from '../screens/EditPacienteScreen';
import PacientesScreen, { Paciente } from '../screens/PacientesScreen';

import CreatePlanoSaudeScreen from '../screens/CreatePlanoSaudeScreen';
import EditPlanoSaudeScreen from '../screens/EditPlanoSaudeScreen';
import PlanosSaudeScreen from '../screens/PlanosSaudeScreen';

import CreateSalaScreen from '../screens/CreateSalaScreen';
import EditSalaScreen from '../screens/EditSalaScreen';
import SalasScreen, { Sala } from '../screens/SalasScreen';

import AgendamentosScreen from '../screens/AgendamentosScreen';
import CreateAgendamentoScreen from '../screens/CreateAgendamentoScreen';
import EditAgendamentoScreen from '../screens/EditAgendamentoScreen';

import ConsultasScreen from '../screens/ConsultasScreen';
import CreateConsultaScreen from '../screens/CreateConsultaScreen';
import EditConsultaScreen from '../screens/EditConsultaScreen';

import CreateProntuarioScreen from '../screens/CreateProntuarioScreen';
import EditProntuarioScreen from '../screens/EditProntuarioScreen';
import ProntuariosScreen, { Prontuario } from '../screens/ProntuariosScreen';

import CreateHistoricoScreen from '../screens/CreateHistoricoScreen';
import EditHistoricoScreen from '../screens/EditHistoricoScreen';
import HistoricosScreen, { Historico } from '../screens/HistoricosScreen';

import CreateExameScreen from '../screens/CreateExameScreen';
import EditExameScreen from '../screens/EditExameScreen';
import ExamesScreen, { Exame } from '../screens/ExamesScreen';

import CreateDiagnosticoScreen from '../screens/CreateDiagnosticoScreen';
import DiagnosticosScreen, { Diagnostico } from '../screens/DiagnosticosScreen';
import EditDiagnosticoScreen from '../screens/EditDiagnosticoScreen';

export type DrawerParamList = {
  Home: undefined;
  Especialidades: undefined;
  CreateEspecialidade: undefined;
  EditEspecialidade: { especialidade: Especialidade };
  Recepcionistas: undefined;
  CreateRecepcionista: undefined;
  EditRecepcionista: { recepcionista: Recepcionista };
  ProfissionaisSaude: undefined;
  CreateProfissionalSaude: undefined;
  EditProfissionalSaude: { profissional_saude: Profissional_saude };
  Pacientes: undefined;
  CreatePaciente: undefined;
  EditPaciente: { paciente: Paciente };
  PlanosSaude: undefined;
  CreatePlanoSaude: undefined;
  EditPlanoSaude: { plano_saude: any };
  Salas: undefined;
  CreateSala: undefined;
  EditSala: { sala: Sala };
  Agendamentos: undefined;
  CreateAgendamento: undefined;
  EditAgendamento: { agendamento: any };
  Consultas: undefined;
  CreateConsulta: undefined;
  EditConsulta: { consulta: any };
  Prontuarios: undefined;
  CreateProntuario: undefined;
  EditProntuario: { prontuario: Prontuario };
  Historicos: undefined;
  CreateHistorico: undefined;
  EditHistorico: { historico: Historico };
  Exames: undefined;
  CreateExame: undefined;
  EditExame: { exame: Exame };
  Diagnosticos: undefined;
  CreateDiagnostico: undefined;
  EditDiagnostico: { diagnostico: Diagnostico };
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
          drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
          title: 'Início',
        }}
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

      <Drawer.Screen
        name="Pacientes"
        component={PacientesScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="people-outline" size={size} color={color} />,
          title: 'Pacientes',
        }}
      />
      <Drawer.Screen
        name="CreatePaciente"
        component={CreatePacienteScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo paciente' }}
      />
      <Drawer.Screen
        name="EditPaciente"
        component={EditPacienteScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar paciente' }}
      />
      <Drawer.Screen
        name="PlanosSaude"
        component={PlanosSaudeScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="shield-checkmark-outline" size={size} color={color} />,
          title: 'Plano de saúde',
        }}
      />
      <Drawer.Screen
        name="CreatePlanoSaude"
        component={CreatePlanoSaudeScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo Plano de saúde' }}
      />
      <Drawer.Screen
        name="EditPlanoSaude"
        component={EditPlanoSaudeScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar Plano de saúde' }}
/>

      <Drawer.Screen
        name="Salas"
        component={SalasScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="shield-checkmark-outline" size={size} color={color} />,
          title: 'Salas',
        }}
      />
      <Drawer.Screen
        name="CreateSala"
        component={CreateSalaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Nova sala' }}
      />
      <Drawer.Screen
        name="EditSala"
        component={EditSalaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar sala' }}
      />
      <Drawer.Screen
        name="Agendamentos"
        component={AgendamentosScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="calendar-outline" size={size} color={color} />,
          title: 'Agendamentos',
        }}
      />
      <Drawer.Screen
        name="CreateAgendamento"
        component={CreateAgendamentoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo agendamento' }}
      />
      <Drawer.Screen
        name="EditAgendamento"
        component={EditAgendamentoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar agendamento' }}
/>
      <Drawer.Screen
        name="Consultas"
        component={ConsultasScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="clipboard-outline" size={size} color={color} />,
          title: 'Consultas',
        }}
      />
      <Drawer.Screen
        name="CreateConsulta"
        component={CreateConsultaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Nova consulta' }}
      />
      <Drawer.Screen
        name="EditConsulta"
        component={EditConsultaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar consulta' }}
      />

      <Drawer.Screen
        name="Prontuarios"
        component={ProntuariosScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="document-text-outline" size={size} color={color} />,
          title: 'Prontuários',
        }}
      />
      <Drawer.Screen
        name="CreateProntuario"
        component={CreateProntuarioScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo prontuário' }}
      />
      <Drawer.Screen
        name="EditProntuario"
        component={EditProntuarioScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar prontuário' }}
      />
      <Drawer.Screen
        name="Historicos"
        component={HistoricosScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="time-outline" size={size} color={color} />,
          title: 'Históricos',
        }}
      />
      <Drawer.Screen
        name="CreateHistorico"
        component={CreateHistoricoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo histórico' }}
      />
      <Drawer.Screen
        name="EditHistorico"
        component={EditHistoricoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar histórico' }}
      />

      <Drawer.Screen
        name="Exames"
        component={ExamesScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="flask-outline" size={size} color={color} />,
          title: 'Exames',
        }}
      />
      <Drawer.Screen
        name="CreateExame"
        component={CreateExameScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo exame' }}
      />
      <Drawer.Screen
        name="EditExame"
        component={EditExameScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar exame' }}
      />
      <Drawer.Screen
        name="Diagnosticos"
        component={DiagnosticosScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="medkit-outline" size={size} color={color} />,
          title: 'Diagnósticos',
        }}
      />
      <Drawer.Screen
        name="CreateDiagnostico"
        component={CreateDiagnosticoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo diagnóstico' }}
      />
      <Drawer.Screen
        name="EditDiagnostico"
        component={EditDiagnosticoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar diagnóstico' }}
      />
    </Drawer.Navigator>


    
    
  );
};

export default DrawerNavigator;