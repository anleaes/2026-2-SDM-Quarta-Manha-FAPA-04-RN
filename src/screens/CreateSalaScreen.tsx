import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { SALAS_STORAGE_KEY, Sala } from './SalasScreen';

type Props = DrawerScreenProps<DrawerParamList, 'CreateSala'>;

const CreateSalaScreen = ({ navigation }: Props) => {
  const [numero, setNumero] = useState('');
  const [andar, setAndar] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setNumero('');
      setAndar('');
      setCapacidade('');
      setStatus('');
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(SALAS_STORAGE_KEY);
      const current: Sala[] = raw ? JSON.parse(raw) : [];
      const novoItem: Sala = {
        id: Date.now(),
        numero,
        andar,
        capacidade,
        status,
      };
      await AsyncStorage.setItem(SALAS_STORAGE_KEY, JSON.stringify([...current, novoItem]));
      navigation.navigate('Salas');
    } catch (error) {
      console.log('Erro ao salvar sala:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nova sala</Text>
      <Text style={styles.label}>Número</Text>
      <TextInput value={numero} onChangeText={setNumero} style={styles.input} />
      <Text style={styles.label}>Andar</Text>
      <TextInput value={andar} onChangeText={setAndar} style={styles.input} />
      <Text style={styles.label}>Capacidade</Text>
      <TextInput value={capacidade} onChangeText={setCapacidade} style={styles.input} />
      <Text style={styles.label}>Status</Text>
      <TextInput value={status} onChangeText={setStatus} style={styles.input} />
      {saving
        ? <ActivityIndicator size="large" color="#4B7BE5" />
        : <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('Salas')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, alignSelf: 'center' },
  label: { fontWeight: '600', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
});

export default CreateSalaScreen;