import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { SALAS_STORAGE_KEY, Sala } from './SalasScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditSala'>;

const EditSalaScreen = ({ route, navigation }: Props) => {
  const { sala } = route.params;
  const [numero, setNumero] = useState(sala.numero);
  const [andar, setAndar] = useState(sala.andar);
  const [capacidade, setCapacidade] = useState(sala.capacidade);
  const [status, setStatus] = useState(sala.status);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNumero(sala.numero);
    setAndar(sala.andar);
    setCapacidade(sala.capacidade);
    setStatus(sala.status);
  }, [sala]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(SALAS_STORAGE_KEY);
      const current: Sala[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === sala.id
          ? { id: sala.id, numero, andar, capacidade, status }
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
    <View style={styles.container}>
      <Text style={styles.label}>Número</Text>
      <TextInput value={numero} onChangeText={setNumero} style={styles.input} />
      <Text style={styles.label}>Andar</Text>
      <TextInput value={andar} onChangeText={setAndar} style={styles.input} />
      <Text style={styles.label}>Capacidade</Text>
      <TextInput value={capacidade} onChangeText={setCapacidade} style={styles.input} />
      <Text style={styles.label}>Status</Text>
      <TextInput value={status} onChangeText={setStatus} style={styles.input} />
      {saving ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Salas')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  label: { fontWeight: 'bold', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
});

export default EditSalaScreen;