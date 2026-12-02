import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Button,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { CONSULTAS_STORAGE_KEY, Consulta } from './ConsultasScreen';
import { EXAMES_STORAGE_KEY, Exame } from './ExamesScreen';
import { PACIENTES_STORAGE_KEY, Paciente } from './PacientesScreen';
import { PROFISSIONAIS_SAUDE_STORAGE_KEY, Profissional_saude } from './ProfissionaisSaudeScreen';

type Props = DrawerScreenProps<DrawerParamList, 'CreateExame'>;

const CreateExameScreen = ({ navigation }: Props) => {
  const [tipo, setTipo] = useState('');
  const [data, setData] = useState('');
  const [paciente, setPaciente] = useState('');
  const [pacientesDisponiveis, setPacientesDisponiveis] = useState<Paciente[]>([]);
  const [profissionalSaude, setProfissionalSaude] = useState('');
  const [profissionaisDisponiveis, setProfissionaisDisponiveis] = useState<Profissional_saude[]>([]);
  const [consulta, setConsulta] = useState('');
  const [consultasDisponiveis, setConsultasDisponiveis] = useState<Consulta[]>([]);
  const [resultado, setResultado] = useState('');
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  const loadRelacoes = async () => {
    try {
      const [rawPacientes, rawProfissionais, rawConsultas] = await Promise.all([
        AsyncStorage.getItem(PACIENTES_STORAGE_KEY),
        AsyncStorage.getItem(PROFISSIONAIS_SAUDE_STORAGE_KEY),
        AsyncStorage.getItem(CONSULTAS_STORAGE_KEY),
      ]);
      setPacientesDisponiveis(rawPacientes ? JSON.parse(rawPacientes) : []);
      setProfissionaisDisponiveis(rawProfissionais ? JSON.parse(rawProfissionais) : []);
      setConsultasDisponiveis(rawConsultas ? JSON.parse(rawConsultas) : []);
    } catch (error) {
      console.log('Erro ao carregar relações do exame:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setTipo('');
      setData('');
      setPaciente('');
      setProfissionalSaude('');
      setConsulta('');
      setResultado('');
      setStatus('');
      loadRelacoes();
    }, [])
  );

  const handleSelectConsulta = (item: Consulta) => {
    const label = `${item.paciente} - ${item.data} ${item.hora}`;
    setConsulta(label);
    if (item.paciente) setPaciente(item.paciente);
    if (item.profissional_saude) setProfissionalSaude(item.profissional_saude);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(EXAMES_STORAGE_KEY);
      const current: Exame[] = raw ? JSON.parse(raw) : [];
      const novoItem: Exame = {
        id: Date.now(),
        tipo,
        data,
        paciente,
        profissional_saude: profissionalSaude,
        consulta,
        resultado,
        status,
      };
      await AsyncStorage.setItem(EXAMES_STORAGE_KEY, JSON.stringify([...current, novoItem]));
      navigation.navigate('Exames');
    } catch (error) {
      console.log('Erro ao salvar exame:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Novo exame</Text>

      <Text style={styles.label}>Tipo</Text>
      <TextInput value={tipo} onChangeText={setTipo} style={styles.input} />

      <Text style={styles.label}>Data</Text>
      <TextInput value={data} onChangeText={setData} style={styles.input} />

      <Text style={styles.label}>Paciente</Text>
      {pacientesDisponiveis.length === 0 ? (
        <Text style={styles.emptyText}>
          Nenhum paciente salvo ainda. Cadastre um em Pacientes.
        </Text>
      ) : (
        <View style={styles.optionsWrap}>
          {pacientesDisponiveis.map((item) => {
            const selected = paciente === item.nome;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.optionChip, selected && styles.optionChipSelected]}
                onPress={() => setPaciente(item.nome)}
              >
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {item.nome}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <Text style={styles.label}>Profissional de saude</Text>
      {profissionaisDisponiveis.length === 0 ? (
        <Text style={styles.emptyText}>
          Nenhum Profissional de saude salvo ainda. Cadastre um em Profissional de saude.
        </Text>
      ) : (
        <View style={styles.optionsWrap}>
          {profissionaisDisponiveis.map((item) => {
            const selected = profissionalSaude === item.nome;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.optionChip, selected && styles.optionChipSelected]}
                onPress={() => setProfissionalSaude(item.nome)}
              >
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {item.nome}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <Text style={styles.label}>Consulta</Text>
      {consultasDisponiveis.length === 0 ? (
        <Text style={styles.emptyText}>
          Nenhuma consulta salva ainda. Cadastre uma em Consultas.
        </Text>
      ) : (
        <View style={styles.optionsWrap}>
          {consultasDisponiveis.map((item) => {
            const label = `${item.paciente} - ${item.data} ${item.hora}`;
            const selected = consulta === label;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.optionChip, selected && styles.optionChipSelected]}
                onPress={() => handleSelectConsulta(item)}
              >
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <Text style={styles.label}>Resultado</Text>
      <TextInput
        value={resultado}
        onChangeText={setResultado}
        style={[styles.input, { height: 90 }]}
        multiline
      />

      <Text style={styles.label}>Status</Text>
      <TextInput value={status} onChangeText={setStatus} style={styles.input} />

      <View style={styles.actions}>
        {saving ? (
          <ActivityIndicator size="large" color="#4B7BE5" />
        ) : (
          <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
        )}
        <Button title="Voltar" onPress={() => navigation.navigate('Exames')} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, alignSelf: 'center' },
  label: { fontWeight: '600', marginTop: 12, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  emptyText: { color: '#666', fontSize: 14, marginBottom: 4 },
  optionsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  optionChip: {
    borderWidth: 1,
    borderColor: '#4B7BE5',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  optionChipSelected: {
    backgroundColor: '#4B7BE5',
  },
  optionText: { color: '#4B7BE5', fontWeight: '500' },
  optionTextSelected: { color: '#fff' },
  actions: { marginTop: 16, gap: 8 },
});

export default CreateExameScreen;