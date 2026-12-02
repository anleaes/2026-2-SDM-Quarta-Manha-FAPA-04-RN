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
import { PACIENTES_STORAGE_KEY, Paciente } from './PacientesScreen';
import { PROFISSIONAIS_SAUDE_STORAGE_KEY, Profissional_saude } from './ProfissionaisSaudeScreen';
import { SALAS_STORAGE_KEY, Sala } from './SalasScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditAgendamento'>;

const EditAgendamentoScreen = ({ route, navigation }: Props) => {
  const { agendamento } = route.params;
  const [data, setData] = useState(agendamento.data);
  const [hora, setHora] = useState(agendamento.hora);
  const [paciente, setPaciente] = useState(agendamento.paciente);
  const [pacientesDisponiveis, setPacientesDisponiveis] = useState<Paciente[]>([]);
  const [profissionalSaude, setProfissionalSaude] = useState(agendamento.profissional_saude);
  const [profissionaisDisponiveis, setProfissionaisDisponiveis] = useState<Profissional_saude[]>([]);
  const [sala, setSala] = useState(agendamento.sala);
  const [salasDisponiveis, setSalasDisponiveis] = useState<Sala[]>([]);
  const [status, setStatus] = useState(agendamento.status);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setData(agendamento.data);
    setHora(agendamento.hora);
    setPaciente(agendamento.paciente);
    setProfissionalSaude(agendamento.profissional_saude);
    setSala(agendamento.sala);
    setStatus(agendamento.status);
  }, [agendamento]);

  const loadRelacoes = async () => {
    try {
      const [rawPacientes, rawProfissionais, rawSalas] = await Promise.all([
        AsyncStorage.getItem(PACIENTES_STORAGE_KEY),
        AsyncStorage.getItem(PROFISSIONAIS_SAUDE_STORAGE_KEY),
        AsyncStorage.getItem(SALAS_STORAGE_KEY),
      ]);
      setPacientesDisponiveis(rawPacientes ? JSON.parse(rawPacientes) : []);
      setProfissionaisDisponiveis(rawProfissionais ? JSON.parse(rawProfissionais) : []);
      setSalasDisponiveis(rawSalas ? JSON.parse(rawSalas) : []);
    } catch (error) {
      console.log('Erro ao carregar dados relacionados ao agendamento:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRelacoes();
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(AGENDAMENTOS_STORAGE_KEY);
      const current: Agendamento[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === agendamento.id
          ? {
              id: agendamento.id,
              data,
              hora,
              paciente,
              profissional_saude: profissionalSaude,
              sala,
              status,
            }
          : item
      );
      await AsyncStorage.setItem(AGENDAMENTOS_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('Agendamentos');
    } catch (error) {
      console.log('Erro ao atualizar agendamento:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Editar agendamento</Text>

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

      <Text style={styles.label}>Status</Text>
      <TextInput value={status} onChangeText={setStatus} style={styles.input} />

      <View style={styles.actions}>
        {saving ? (
          <ActivityIndicator size="large" color="#4B7BE5" />
        ) : (
          <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
        )}
        <Button title="Voltar" onPress={() => navigation.navigate('Agendamentos')} />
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

export default EditAgendamentoScreen;