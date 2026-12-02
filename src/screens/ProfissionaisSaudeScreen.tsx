import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'ProfissionaisSaude'>;

export type Profissional_saude = {
  id: number;
  nome: string;
  registro: string;
  especialidade: string;
  telefone: string;
  email: string;
};

export const PROFISSIONAIS_SAUDE_STORAGE_KEY = '@clinicapp:profissionais_saude';

const ProfissionaisSaudeScreen = ({ navigation }: Props) => {
  const [profissionais, setProfissionais] = useState<Profissional_saude[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProfissionais = async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(PROFISSIONAIS_SAUDE_STORAGE_KEY);
      const data: Profissional_saude[] = raw ? JSON.parse(raw) : [];
      setProfissionais(data);
    } catch (error) {
      console.log('Erro ao carregar Profissional de saude:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchProfissionais();
    }, [])
  );

  const handleDelete = async (id: number) => {
    try {
      const updated = profissionais.filter(item => item.id !== id);
      setProfissionais(updated);
      await AsyncStorage.setItem(PROFISSIONAIS_SAUDE_STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.log('Erro ao excluir Profissional de saude:', error);
    }
  };

  const renderItem = ({ item }: { item: Profissional_saude }) => (
    <View style={styles.card}>
      <Text style={styles.name}>nome:{item.nome}</Text>
      <Text style={styles.description}>registro:{item.registro}</Text>
      <Text style={styles.description}>especialidade:{item.especialidade}</Text>
      <Text style={styles.description}>telefone:{item.telefone}</Text>
      <Text style={styles.description}>email:{item.email}</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('EditProfissionalSaude', { profissional_saude: item })}
        >
          <Text style={styles.editText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.editText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profissional de saude</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <FlatList
          data={profissionais}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateProfissionalSaude')}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: '#333', alignSelf: 'center' },
  card: {
    backgroundColor: '#f0f4ff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  name: { fontSize: 18, fontWeight: '600', color: '#222' },
  description: { fontSize: 14, color: '#666', marginTop: 4 },
  editButton: { backgroundColor: '#4B7BE5', padding: 8, borderRadius: 6, marginRight: 8 },
  editText: { color: '#fff', fontWeight: '500' },
  fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: '#0D47A1', borderRadius: 28, padding: 14, elevation: 4 },
  deleteButton: { backgroundColor: '#E54848', padding: 8, borderRadius: 6, marginRight: 8 },
  row: { flexDirection: 'row', marginTop: 8, alignSelf: 'flex-end' },
});

export default ProfissionaisSaudeScreen;