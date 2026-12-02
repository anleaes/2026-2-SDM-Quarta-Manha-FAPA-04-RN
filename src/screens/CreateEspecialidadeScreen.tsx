import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { ESPECIALIDADES_STORAGE_KEY, Especialidade } from './EspecialidadesScreen';

type Props = DrawerScreenProps<DrawerParamList, 'CreateEspecialidade'>;

const CreateEspecialidadeScreen = ({ navigation }: Props) => {
  const [tipo, setTipo] = useState('');
  const [prerequisito, setPrerequisito] = useState('');
  const [status, setStatus] = useState('');
  const [descricao, setDescricao] = useState('');
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setTipo('');
      setPrerequisito('');
      setStatus('');
      setDescricao('');
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(ESPECIALIDADES_STORAGE_KEY);
      const current: Especialidade[] = raw ? JSON.parse(raw) : [];
      const novoItem: Especialidade = {
        id: Date.now(),
        tipo,
        prerequisito,
        status,
        descricao,
      };
      await AsyncStorage.setItem(ESPECIALIDADES_STORAGE_KEY, JSON.stringify([...current, novoItem]));
      navigation.navigate('Especialidades');
    } catch (error) {
      console.log('Erro ao salvar especialidade:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nova especialidade</Text>
      <Text style={styles.label}>Tipo</Text>
      <TextInput value={tipo} onChangeText={setTipo} style={styles.input} />
      <Text style={styles.label}>Pre Requisitos</Text>
      <TextInput value={prerequisito} onChangeText={setPrerequisito} style={styles.input} />
      <Text style={styles.label}>Status</Text>
      <TextInput value={status} onChangeText={setStatus} style={styles.input} />
      <Text style={styles.label}>Descrição</Text>
      <TextInput
        value={descricao}
        onChangeText={setDescricao}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      {saving
        ? <ActivityIndicator size="large" color="#4B7BE5" />
        : <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('Especialidades')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, alignSelf: 'center' },
  label: { fontWeight: '600', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
});

export default CreateEspecialidadeScreen;