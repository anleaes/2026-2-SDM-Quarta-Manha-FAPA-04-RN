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
import { PACIENTES_STORAGE_KEY, Paciente } from './PacientesScreen';
import { PROFISSIONAIS_SAUDE_STORAGE_KEY, Profissional_saude } from './ProfissionaisSaudeScreen';
import { PRONTUARIOS_STORAGE_KEY, Prontuario } from './ProntuariosScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditProntuario'>;

const EditProntuarioScreen = ({ route, navigation }: Props) => {
  const { prontuario } = route.params;
  const [paciente, setPaciente] = useState(prontuario.paciente);
  const [pacientesDisponiveis, setPacientesDisponiveis] = useState<Paciente[]>([]);
  const [profissionalSaude, setProfissionalSaude] = useState(prontuario.profissional_saude);
  const [profissionaisDisponiveis, setProfissionaisDisponiveis] = useState<Profissional_saude[]>([]);
  const [dataAbertura, setDataAbertura] = useState(prontuario.data_abertura);
  const [queixaPrincipal, setQueixaPrincipal] = useState(prontuario.queixa_principal);
  const [observacoes, setObservacoes] = useState(prontuario.observacoes);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setPaciente(prontuario.paciente);
    setProfissionalSaude(prontuario.profissional_saude);
    setDataAbertura(prontuario.data_abertura);
    setQueixaPrincipal(prontuario.queixa_principal);
    setObservacoes(prontuario.observacoes);
  }, [prontuario]);

  const loadRelacoes = async () => {
    try {
      const [rawPacientes, rawProfissionais] = await Promise.all([
        AsyncStorage.getItem(PACIENTES_STORAGE_KEY),
        AsyncStorage.getItem(PROFISSIONAIS_SAUDE_STORAGE_KEY),
      ]);
      setPacientesDisponiveis(rawPacientes ? JSON.parse(rawPacientes) : []);
      setProfissionaisDisponiveis(rawProfissionais ? JSON.parse(rawProfissionais) : []);
    } catch (error) {
      console.log('Erro ao carregar relações do prontuário:', error);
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
      const raw = await AsyncStorage.getItem(PRONTUARIOS_STORAGE_KEY);
      const current: Prontuario[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === prontuario.id
          ? {
              id: prontuario.id,
              paciente,
              profissional_saude: profissionalSaude,
              data_abertura: dataAbertura,
              queixa_principal: queixaPrincipal,
              observacoes,
            }
          : item
      );
      await AsyncStorage.setItem(PRONTUARIOS_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('Prontuarios');
    } catch (error) {
      console.log('Erro ao atualizar prontuário:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Editar prontuário</Text>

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

      <Text style={styles.label}>Data de abertura</Text>
      <TextInput value={dataAbertura} onChangeText={setDataAbertura} style={styles.input} />

      <Text style={styles.label}>Queixa principal</Text>
      <TextInput value={queixaPrincipal} onChangeText={setQueixaPrincipal} style={styles.input} />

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
        <Button title="Voltar" onPress={() => navigation.navigate('Prontuarios')} />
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

export default EditProntuarioScreen;