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
import { CONSULTAS_STORAGE_KEY, Consulta } from './ConsultasScreen';
import { DIAGNOSTICOS_STORAGE_KEY, Diagnostico } from './DiagnosticosScreen';
import { PACIENTES_STORAGE_KEY, Paciente } from './PacientesScreen';
import { PROFISSIONAIS_SAUDE_STORAGE_KEY, Profissional_saude } from './ProfissionaisSaudeScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditDiagnostico'>;

const EditDiagnosticoScreen = ({ route, navigation }: Props) => {
  const { diagnostico } = route.params;
  const [data, setData] = useState(diagnostico.data);
  const [paciente, setPaciente] = useState(diagnostico.paciente);
  const [pacientesDisponiveis, setPacientesDisponiveis] = useState<Paciente[]>([]);
  const [profissionalSaude, setProfissionalSaude] = useState(diagnostico.profissional_saude);
  const [profissionaisDisponiveis, setProfissionaisDisponiveis] = useState<Profissional_saude[]>([]);
  const [consulta, setConsulta] = useState(diagnostico.consulta);
  const [consultasDisponiveis, setConsultasDisponiveis] = useState<Consulta[]>([]);
  const [descricao, setDescricao] = useState(diagnostico.descricao);
  const [cid, setCid] = useState(diagnostico.cid);
  const [observacoes, setObservacoes] = useState(diagnostico.observacoes);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setData(diagnostico.data);
    setPaciente(diagnostico.paciente);
    setProfissionalSaude(diagnostico.profissional_saude);
    setConsulta(diagnostico.consulta);
    setDescricao(diagnostico.descricao);
    setCid(diagnostico.cid);
    setObservacoes(diagnostico.observacoes);
  }, [diagnostico]);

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
      console.log('Erro ao carregar relações do diagnóstico:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRelacoes();
    }, [])
  );

  const handleSelectConsulta = (item: Consulta) => {
    const label = `${item.paciente} - ${item.data} ${item.hora}`;
    setConsulta(label);
    if (item.data) setData(item.data);
    if (item.paciente) setPaciente(item.paciente);
    if (item.profissional_saude) setProfissionalSaude(item.profissional_saude);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(DIAGNOSTICOS_STORAGE_KEY);
      const current: Diagnostico[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === diagnostico.id
          ? {
              id: diagnostico.id,
              data,
              paciente,
              profissional_saude: profissionalSaude,
              consulta,
              descricao,
              cid,
              observacoes,
            }
          : item
      );
      await AsyncStorage.setItem(DIAGNOSTICOS_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('Diagnosticos');
    } catch (error) {
      console.log('Erro ao atualizar diagnóstico:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Editar diagnóstico</Text>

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

      <Text style={styles.label}>Descrição</Text>
      <TextInput value={descricao} onChangeText={setDescricao} style={styles.input} />

      <Text style={styles.label}>CID</Text>
      <TextInput value={cid} onChangeText={setCid} style={styles.input} />

      <Text style={styles.label}>Observações</Text>
      <TextInput
        value={observacoes}
        onChangeText={setObservacoes}
        style={[styles.input, { height: 90 }]}
        multiline
      />

      <View style={styles.actions}>
        {saving ? (
          <ActivityIndicator size="large" color="#4B7BE5" />
        ) : (
          <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
        )}
        <Button title="Voltar" onPress={() => navigation.navigate('Diagnosticos')} />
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

export default EditDiagnosticoScreen;