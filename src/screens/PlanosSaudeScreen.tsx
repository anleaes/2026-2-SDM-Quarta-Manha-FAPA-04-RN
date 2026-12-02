import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'PlanosSaude'>;

export type Plano_saude = {
  id: number;
  nome: string;
  codigo_ans: string;
  cobertura: string;
  telefone: string;
  status: string;
};

export const PLANOS_SAUDE_STORAGE_KEY = '@clinicapp:planos_saude';

const PlanosSaudeScreen = ({ navigation }: Props) => {
  const [planos, setPlanos] = useState<Plano_saude[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPlanos = async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(PLANOS_SAUDE_STORAGE_KEY);
      const data: Plano_saude[] = raw ? JSON.parse(raw) : [];
      setPlanos(data);
    } catch (error) {
      console.log('Erro ao carregar planos de saúde:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchPlanos();
    }, [])
  );

  const handleDelete = async (id: number) => {
    try {
      const updated = planos.filter(item => item.id !== id);
      setPlanos(updated);
      await AsyncStorage.setItem(PLANOS_SAUDE_STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.log('Erro ao excluir plano de saúde:', error);
    }
  };

  const renderItem = ({ item }: { item: Plano_saude }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.nome}</Text>
      <Text style={styles.description}>{item.codigo_ans}</Text>
      <Text style={styles.description}>{item.cobertura}</Text>
      <Text style={styles.description}>{item.telefone}</Text>
      <Text style={styles.description}>{item.status}</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('EditPlanoSaude', { plano_saude: item })}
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
      <Text style={styles.title}>Plano de saúde</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <FlatList
          data={planos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreatePlanoSaude')}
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

export default PlanosSaudeScreen;