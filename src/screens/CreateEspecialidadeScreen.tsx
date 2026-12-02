import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { ESPECIALIDADES_STORAGE_KEY, Especialidade } from './EspecialidadesScreen';

type Props = DrawerScreenProps<DrawerParamList, 'CreateEspecialidade'>;

const CreateEspecialidadeScreen = ({ navigation }: Props) => {
  const [tipo, setTipo] = useState('');
  const [preRequisitos, setPreRequisitos] = useState('');
  const [status, setStatus] = useState('');
  const [descricao, setDescricao] = useState('');
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setTipo('');
      setPreRequisitos('');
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
        pre_requisitos: preRequisitos,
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
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>Nova especialidade</Text>

      <Text style={styles.label}>Tipo</Text>
      <TextInput value={tipo} onChangeText={setTipo} style={styles.input} />

      <Text style={styles.label}>Pré-requisitos</Text>
      <TextInput value={preRequisitos} onChangeText={setPreRequisitos} style={styles.input} />

      <Text style={styles.label}>Status</Text>
      <TextInput value={status} onChangeText={setStatus} style={styles.input} />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        value={descricao}
        onChangeText={setDescricao}
        style={[styles.input, { height: 90 }]}
        multiline
      />

      <View style={styles.actions}>
        {saving ? (
          <ActivityIndicator size="large" color="#4B7BE5" />
        ) : (
          <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
        )}
        <Button title="Voltar" onPress={() => navigation.navigate('Especialidades')} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, alignSelf: 'center' },
  label: { fontWeight: '600', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  actions: { marginTop: 16, gap: 8 },
});

export default CreateEspecialidadeScreen;