import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { RECEPCIONISTAS_STORAGE_KEY, Recepcionista } from './RecepcionistasScreen';

type Props = DrawerScreenProps<DrawerParamList, 'CreateRecepcionista'>;

const CreateRecepcionistaScreen = ({ navigation }: Props) => {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cpf, setCpf] = useState('');
  const [turno, setTurno] = useState('');
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setNome('');
      setTelefone('');
      setCpf('');
      setTurno('');
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(RECEPCIONISTAS_STORAGE_KEY);
      const current: Recepcionista[] = raw ? JSON.parse(raw) : [];
      const novoItem: Recepcionista = {
        id: Date.now(),
        nome,
        telefone,
        cpf,
        turno,
      };
      await AsyncStorage.setItem(RECEPCIONISTAS_STORAGE_KEY, JSON.stringify([...current, novoItem]));
      navigation.navigate('Recepcionistas');
    } catch (error) {
      console.log('Erro ao salvar recepcionista:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo recepcionista</Text>
      <Text style={styles.label}>Nome</Text>
      <TextInput value={nome} onChangeText={setNome} style={styles.input} />
      <Text style={styles.label}>Telefone</Text>
      <TextInput value={telefone} onChangeText={setTelefone} style={styles.input} />
      <Text style={styles.label}>CPF</Text>
      <TextInput value={cpf} onChangeText={setCpf} style={styles.input} />
      <Text style={styles.label}>Turno</Text>
      <TextInput value={turno} onChangeText={setTurno} style={styles.input} />
      {saving
        ? <ActivityIndicator size="large" color="#4B7BE5" />
        : <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('Recepcionistas')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, alignSelf: 'center' },
  label: { fontWeight: '600', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
});

export default CreateRecepcionistaScreen;