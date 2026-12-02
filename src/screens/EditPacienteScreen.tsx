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
import { PLANOS_SAUDE_STORAGE_KEY, Plano_saude } from './PlanosSaudeScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditPaciente'>;

const EditPacienteScreen = ({ route, navigation }: Props) => {
  const { paciente } = route.params;
  const [nome, setNome] = useState(paciente.nome);
  const [cpf, setCpf] = useState(paciente.cpf);
  const [dataNascimento, setDataNascimento] = useState(paciente.data_nascimento);
  const [telefone, setTelefone] = useState(paciente.telefone);
  const [endereco, setEndereco] = useState(paciente.endereco);
  const [planoSaude, setPlanoSaude] = useState(paciente.plano_saude);
  const [planosDisponiveis, setPlanosDisponiveis] = useState<Plano_saude[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(paciente.nome);
    setCpf(paciente.cpf);
    setDataNascimento(paciente.data_nascimento);
    setTelefone(paciente.telefone);
    setEndereco(paciente.endereco);
    setPlanoSaude(paciente.plano_saude);
  }, [paciente]);

  const loadPlanos = async () => {
    try {
      const raw = await AsyncStorage.getItem(PLANOS_SAUDE_STORAGE_KEY);
      setPlanosDisponiveis(raw ? JSON.parse(raw) : []);
    } catch (error) {
      console.log('Erro ao carregar planos de saúde:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadPlanos();
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(PACIENTES_STORAGE_KEY);
      const current: Paciente[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === paciente.id
          ? {
              id: paciente.id,
              nome,
              cpf,
              data_nascimento: dataNascimento,
              telefone,
              endereco,
              plano_saude: planoSaude,
            }
          : item
      );
      await AsyncStorage.setItem(PACIENTES_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('Pacientes');
    } catch (error) {
      console.log('Erro ao atualizar paciente:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Editar paciente</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput value={nome} onChangeText={setNome} style={styles.input} />

      <Text style={styles.label}>CPF</Text>
      <TextInput value={cpf} onChangeText={setCpf} style={styles.input} />

      <Text style={styles.label}>Data de nascimento</Text>
      <TextInput value={dataNascimento} onChangeText={setDataNascimento} style={styles.input} />

      <Text style={styles.label}>Telefone</Text>
      <TextInput value={telefone} onChangeText={setTelefone} style={styles.input} />

      <Text style={styles.label}>Endereço</Text>
      <TextInput value={endereco} onChangeText={setEndereco} style={styles.input} />

      <Text style={styles.label}>Plano de saúde</Text>
      {planosDisponiveis.length === 0 ? (
        <Text style={styles.emptyText}>
          Nenhum plano de saúde salvo ainda. Cadastre um em Planos de saúde.
        </Text>
      ) : (
        <View style={styles.optionsWrap}>
          {planosDisponiveis.map((item) => {
            const label = item.nome ?? String(item.id);
            const selected = planoSaude === label;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.optionChip, selected && styles.optionChipSelected]}
                onPress={() => setPlanoSaude(label)}
              >
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <View style={styles.actions}>
        {saving ? (
          <ActivityIndicator size="large" color="#4B7BE5" />
        ) : (
          <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
        )}
        <Button title="Voltar" onPress={() => navigation.navigate('Pacientes')} />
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

export default EditPacienteScreen;