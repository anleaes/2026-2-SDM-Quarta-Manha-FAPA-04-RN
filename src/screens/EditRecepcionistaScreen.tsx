import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { RECEPCIONISTAS_STORAGE_KEY, Recepcionista } from './RecepcionistasScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditRecepcionista'>;

const EditRecepcionistaScreen = ({ route, navigation }: Props) => {
  const { recepcionista } = route.params;
  const [nome, setNome] = useState(recepcionista.nome);
  const [telefone, setTelefone] = useState(recepcionista.telefone);
  const [cpf, setCpf] = useState(recepcionista.cpf);
  const [turno, setTurno] = useState(recepcionista.turno);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(recepcionista.nome);
    setTelefone(recepcionista.telefone);
    setCpf(recepcionista.cpf);
    setTurno(recepcionista.turno);
  }, [recepcionista]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(RECEPCIONISTAS_STORAGE_KEY);
      const current: Recepcionista[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === recepcionista.id
          ? { id: recepcionista.id, nome, telefone, cpf, turno }
          : item
      );
      await AsyncStorage.setItem(RECEPCIONISTAS_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('Recepcionistas');
    } catch (error) {
      console.log('Erro ao atualizar recepcionista:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome</Text>
      <TextInput value={nome} onChangeText={setNome} style={styles.input} />
      <Text style={styles.label}>Telefone</Text>
      <TextInput value={telefone} onChangeText={setTelefone} style={styles.input} />
      <Text style={styles.label}>CPF</Text>
      <TextInput value={cpf} onChangeText={setCpf} style={styles.input} />
      <Text style={styles.label}>Turno</Text>
      <TextInput value={turno} onChangeText={setTurno} style={styles.input} />
      {saving ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('Recepcionistas')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  label: { fontWeight: 'bold', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
});

export default EditRecepcionistaScreen;