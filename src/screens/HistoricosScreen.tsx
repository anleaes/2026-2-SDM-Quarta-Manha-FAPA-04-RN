import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'Historicos'>;

export type Historico = {
  id: number;
  paciente: string;
  profissional_saude: string;
  data: string;
  descricao: string;
  observacoes: string;
};

export const HISTORICOS_STORAGE_KEY = '@clinicapp:historicos';

const HistoricosScreen = ({ navigation }: Props) => {
  const [historicos, setHistoricos] = useState<Historico[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHistoricos = async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(HISTORICOS_STORAGE_KEY);
      const data: Historico[] = raw ? JSON.parse(raw) : [];
      setHistoricos(data);
    } catch (error) {
      console.log('Erro ao carregar históricos:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchHistoricos();
    }, [])
  );

  const handleDelete = async (id: number) => {
    try {
      const updated = historicos.filter(item => item.id !== id);
      setHistoricos(updated);
      await AsyncStorage.setItem(HISTORICOS_STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.log('Erro ao excluir histórico:', error);
    }
  };

  const renderItem = ({ item }: { item: Historico }) => (
    <View style={styles.card}>
      <Text style={styles.name}>paciente:{item.paciente}</Text>
      <Text style={styles.description}>Profissional de saude:{item.profissional_saude}</Text>
      <Text style={styles.description}>data:{item.data}</Text>
      <Text style={styles.description}>descricao:{item.descricao}</Text>
      <Text style={styles.description}>observacoes:{item.observacoes}</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('EditHistorico', { historico: item })}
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
      <Text style={styles.title}>Históricos</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <FlatList
          data={historicos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateHistorico')}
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

export default HistoricosScreen;