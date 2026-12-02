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
import { ESPECIALIDADES_STORAGE_KEY, Especialidade } from './EspecialidadesScreen';
import { PROFISSIONAIS_SAUDE_STORAGE_KEY, Profissional_saude } from './ProfissionaisSaudeScreen';

type Props = DrawerScreenProps<DrawerParamList, 'CreateProfissionalSaude'>;

const CreateProfissionalSaudeScreen = ({ navigation }: Props) => {
  const [nome, setNome] = useState('');
  const [registro, setRegistro] = useState('');
  const [especialidade, setEspecialidade] = useState('');
  const [especialidadesDisponiveis, setEspecialidadesDisponiveis] = useState<Especialidade[]>([]);
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);

  const loadEspecialidades = async () => {
    try {
      const raw = await AsyncStorage.getItem(ESPECIALIDADES_STORAGE_KEY);
      const list: Especialidade[] = raw ? JSON.parse(raw) : [];
      setEspecialidadesDisponiveis(list);
    } catch (error) {
      console.log('Erro ao carregar especialidades:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setNome('');
      setRegistro('');
      setEspecialidade('');
      setTelefone('');
      setEmail('');
      loadEspecialidades();
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(PROFISSIONAIS_SAUDE_STORAGE_KEY);
      const current: Profissional_saude[] = raw ? JSON.parse(raw) : [];
      const novoItem: Profissional_saude = {
        id: Date.now(),
        nome,
        registro,
        especialidade,
        telefone,
        email,
      };
      await AsyncStorage.setItem(PROFISSIONAIS_SAUDE_STORAGE_KEY, JSON.stringify([...current, novoItem]));
      navigation.navigate('ProfissionaisSaude');
    } catch (error) {
      console.log('Erro ao salvar Profissional de saude:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Novo Profissional de saude</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput value={nome} onChangeText={setNome} style={styles.input} />

      <Text style={styles.label}>Registro</Text>
      <TextInput value={registro} onChangeText={setRegistro} style={styles.input} />

      <Text style={styles.label}>Especialidade</Text>
      {especialidadesDisponiveis.length === 0 ? (
        <Text style={styles.emptyText}>
          Nenhuma especialidade salva ainda. Cadastre uma em Especialidades.
        </Text>
      ) : (
        <View style={styles.optionsWrap}>
          {especialidadesDisponiveis.map((item) => {
            const selected = especialidade === item.tipo;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.optionChip, selected && styles.optionChipSelected]}
                onPress={() => setEspecialidade(item.tipo)}
              >
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {item.tipo}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <Text style={styles.label}>Telefone</Text>
      <TextInput value={telefone} onChangeText={setTelefone} style={styles.input} />

      <Text style={styles.label}>E-mail</Text>
      <TextInput value={email} onChangeText={setEmail} style={styles.input} />

      <View style={styles.actions}>
        {saving ? (
          <ActivityIndicator size="large" color="#4B7BE5" />
        ) : (
          <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
        )}
        <Button title="Voltar" onPress={() => navigation.navigate('ProfissionaisSaude')} />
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

export default CreateProfissionalSaudeScreen;