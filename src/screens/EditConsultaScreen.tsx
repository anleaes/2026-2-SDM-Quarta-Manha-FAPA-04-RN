import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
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
import { AGENDAMENTOS_STORAGE_KEY, Agendamento } from './AgendamentosScreen';
import { CONSULTAS_STORAGE_KEY, Consulta } from './ConsultasScreen';
import { PACIENTES_STORAGE_KEY, Paciente } from './PacientesScreen';
import { PROFISSIONAIS_SAUDE_STORAGE_KEY, Profissional_saude } from './ProfissionaisSaudeScreen';
import { SALAS_STORAGE_KEY, Sala } from './SalasScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditConsulta'>;

const EditConsultaScreen = ({ route, navigation }: Props) => {
  const { consulta } = route.params;
  const [data, setData] = useState(consulta.data);
  const [hora, setHora] = useState(consulta.hora);
  const [agendamento, setAgendamento] = useState(consulta.agendamento);
  const [agendamentosDisponiveis, setAgendamentosDisponiveis] = useState<Agendamento[]>([]);
  const [paciente, setPaciente] = useState(consulta.paciente);
  const [pacientesDisponiveis, setPacientesDisponiveis] = useState<Paciente[]>([]);
  const [profissionalSaude, setProfissionalSaude] = useState(consulta.profissional_saude);
  const [profissionaisDisponiveis, setProfissionaisDisponiveis] = useState<Profissional_saude[]>([]);
  const [sala, setSala] = useState(consulta.sala);
  const [salasDisponiveis, setSalasDisponiveis] = useState<Sala[]>([]);
  const [observacoes, setObservacoes] = useState(consulta.observacoes);
  const [status, setStatus] = useState(consulta.status);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setData(consulta.data);
    setHora(consulta.hora);
    setAgendamento(consulta.agendamento);
    setPaciente(consulta.paciente);
    setProfissionalSaude(consulta.profissional_saude);
    setSala(consulta.sala);
    setObservacoes(consulta.observacoes);
    setStatus(consulta.status);
  }, [consulta]);

  const loadRelacoes = async () => {
    try {
      const [rawAgendamentos, rawPacientes, rawProfissionais, rawSalas] = await Promise.all([
        AsyncStorage.getItem(AGENDAMENTOS_STORAGE_KEY),
        AsyncStorage.getItem(PACIENTES_STORAGE_KEY),
        AsyncStorage.getItem(PROFISSIONAIS_SAUDE_STORAGE_KEY),
        AsyncStorage.getItem(SALAS_STORAGE_KEY),
      ]);
      setAgendamentosDisponiveis(rawAgendamentos ? JSON.parse(rawAgendamentos) : []);
      setPacientesDisponiveis(rawPacientes ? JSON.parse(rawPacientes) : []);
      setProfissionaisDisponiveis(rawProfissionais ? JSON.parse(rawProfissionais) : []);
      setSalasDisponiveis(rawSalas ? JSON.parse(rawSalas) : []);
    } catch (error) {
      console.log('Erro ao carregar dados relacionados à consulta:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRelacoes();
    }, [])
  );

  const handleSelectAgendamento = (item: Agendamento) => {
    const label = `${item.paciente} - ${item.data} ${item.hora}`;
    setAgendamento(label);
    if (item.data) setData(item.data);
    if (item.hora) setHora(item.hora);
    if (item.paciente) setPaciente(item.paciente);
    if (item.profissional_saude) setProfissionalSaude(item.profissional_saude);
    if (item.sala) setSala(item.sala);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(CONSULTAS_STORAGE_KEY);
      const current: Consulta[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === consulta.id
          ? {
              id: consulta.id,
              data,
              hora,
              agendamento,
              paciente,
              profissional_saude: profissionalSaude,
              sala,
              observacoes,
              status,
            }
          : item
      );
      await AsyncStorage.setItem(CONSULTAS_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('Consultas');
    } catch (error) {
      console.log('Erro ao atualizar consulta:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Editar consulta</Text>

      <Text style={styles.label}>Agendamento</Text>
      {agendamentosDisponiveis.length === 0 ? (
        <Text style={styles.emptyText}>
          Nenhum agendamento salvo ainda. Cadastre um em Agendamentos.
        </Text>
      ) : (
        <View style={styles.optionsWrap}>
          {agendamentosDisponiveis.map((item) => {
            const label = `${item.paciente} - ${item.data} ${item.hora}`;
            const selected = agendamento === label;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.optionChip, selected && styles.optionChipSelected]}
                onPress={() => handleSelectAgendamento(item)}
              >
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <Text style={styles.label}>Data</Text>
      <TextInput value={data} onChangeText={setData} style={styles.input} />

      <Text style={styles.label}>Hora</Text>
      <TextInput value={hora} onChangeText={setHora} style={styles.input} />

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

      <Text style={styles.label}>Sala</Text>
      {salasDisponiveis.length === 0 ? (
        <Text style={styles.emptyText}>
          Nenhuma sala salva ainda. Cadastre uma em Salas.
        </Text>
      ) : (
        <View style={styles.optionsWrap}>
          {salasDisponiveis.map((item) => {
            const selected = sala === item.numero;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.optionChip, selected && styles.optionChipSelected]}
                onPress={() => setSala(item.numero)}
              >
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {item.numero}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <Text style={styles.label}>Observações</Text>
      <TextInput
        value={observacoes}
        onChangeText={setObservacoes}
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
        <Button title="Voltar" onPress={() => navigation.navigate('Consultas')} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, alignSelf: 'center' },
  label: { fontWeight: 'bold', marginTop: 12, marginBottom: 6 },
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

export default EditConsultaScreen;