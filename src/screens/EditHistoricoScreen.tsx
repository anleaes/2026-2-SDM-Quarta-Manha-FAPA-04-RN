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
import { HISTORICOS_STORAGE_KEY, Historico } from './HistoricosScreen';
import { PACIENTES_STORAGE_KEY, Paciente } from './PacientesScreen';
import { PROFISSIONAIS_SAUDE_STORAGE_KEY, Profissional_saude } from './ProfissionaisSaudeScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditHistorico'>;

const EditHistoricoScreen = ({ route, navigation }: Props) => {
  const { historico } = route.params;
  const [paciente, setPaciente] = useState(historico.paciente);
  const [pacientesDisponiveis, setPacientesDisponiveis] = useState<Paciente[]>([]);
  const [profissionalSaude, setProfissionalSaude] = useState(historico.profissional_saude);
  const [profissionaisDisponiveis, setProfissionaisDisponiveis] = useState<Profissional_saude[]>([]);
  const [data, setData] = useState(historico.data);
  const [descricao, setDescricao] = useState(historico.descricao);
  const [observacoes, setObservacoes] = useState(historico.observacoes);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setPaciente(historico.paciente);
    setProfissionalSaude(historico.profissional_saude);
    setData(historico.data);
    setDescricao(historico.descricao);
    setObservacoes(historico.observacoes);
  }, [historico]);

  const loadRelacoes = async () => {
    try {
      const [rawPacientes, rawProfissionais] = await Promise.all([
        AsyncStorage.getItem(PACIENTES_STORAGE_KEY),
        AsyncStorage.getItem(PROFISSIONAIS_SAUDE_STORAGE_KEY),
      ]);
      setPacientesDisponiveis(rawPacientes ? JSON.parse(rawPacientes) : []);
      setProfissionaisDisponiveis(rawProfissionais ? JSON.parse(rawProfissionais) : []);
    } catch (error) {
      console.log('Erro ao carregar relações do histórico:', error);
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
      const raw = await AsyncStorage.getItem(HISTORICOS_STORAGE_KEY);
      const current: Historico[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === historico.id
          ? {
              id: historico.id,
              paciente,
              profissional_saude: profissionalSaude,
              data,
              descricao,
              observacoes,
            }
          : item
      );
      await AsyncStorage.setItem(HISTORICOS_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('Historicos');
    } catch (error) {
      console.log('Erro ao atualizar histórico:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Editar histórico</Text>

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

      <Text style={styles.label}>Data</Text>
      <TextInput value={data} onChangeText={setData} style={styles.input} />

      <Text style={styles.label}>Descrição</Text>
      <TextInput value={descricao} onChangeText={setDescricao} style={styles.input} />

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
        <Button title="Voltar" onPress={() => navigation.navigate('Historicos')} />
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

export default EditHistoricoScreen;