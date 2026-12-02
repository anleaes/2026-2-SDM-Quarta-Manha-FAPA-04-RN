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
import { PROFISSIONAIS_SAUDE_STORAGE_KEY, Profissional_saude } from './ProfissionaisSaudeScreen';
import { SALAS_STORAGE_KEY, Sala } from './SalasScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditSala'>;

const EditSalaScreen = ({ route, navigation }: Props) => {
  const { sala } = route.params;
  const [numero, setNumero] = useState(sala.numero);
  const [andar, setAndar] = useState(sala.andar);
  const [profissionalSaude, setProfissionalSaude] = useState(sala.profissional_saude);
  const [profissionaisDisponiveis, setProfissionaisDisponiveis] = useState<Profissional_saude[]>([]);
  const [status, setStatus] = useState(sala.status);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNumero(sala.numero);
    setAndar(sala.andar);
    setProfissionalSaude(sala.profissional_saude);
    setStatus(sala.status);
  }, [sala]);

  const loadProfissionais = async () => {
    try {
      const raw = await AsyncStorage.getItem(PROFISSIONAIS_SAUDE_STORAGE_KEY);
      const list: Profissional_saude[] = raw ? JSON.parse(raw) : [];
      setProfissionaisDisponiveis(list);
    } catch (error) {
      console.log('Erro ao carregar Profissional de saude:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadProfissionais();
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(SALAS_STORAGE_KEY);
      const current: Sala[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === sala.id
          ? {
              id: sala.id,
              numero,
              andar,
              profissional_saude: profissionalSaude,
              status,
            }
          : item
      );
      await AsyncStorage.setItem(SALAS_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('Salas');
    } catch (error) {
      console.log('Erro ao atualizar sala:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Editar sala</Text>

      <Text style={styles.label}>Número</Text>
      <TextInput value={numero} onChangeText={setNumero} style={styles.input} />

      <Text style={styles.label}>Andar</Text>
      <TextInput value={andar} onChangeText={setAndar} style={styles.input} />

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

      <Text style={styles.label}>Status</Text>
      <TextInput value={status} onChangeText={setStatus} style={styles.input} />

      <View style={styles.actions}>
        {saving ? (
          <ActivityIndicator size="large" color="#4B7BE5" />
        ) : (
          <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
        )}
        <Button title="Voltar" onPress={() => navigation.navigate('Salas')} />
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

export default EditSalaScreen;