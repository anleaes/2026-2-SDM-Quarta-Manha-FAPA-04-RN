import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { ESPECIALIDADES_STORAGE_KEY, Especialidade } from './EspecialidadesScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditEspecialidade'>;

const EditEspecialidadeScreen = ({ route, navigation }: Props) => {
  const { especialidade } = route.params;
  const [tipo, setTipo] = useState(especialidade.tipo);
  const [preRequisitos, setPreRequisitos] = useState(especialidade.pre_requisitos);
  const [status, setStatus] = useState(especialidade.status);
  const [descricao, setDescricao] = useState(especialidade.descricao);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTipo(especialidade.tipo);
    setPreRequisitos(especialidade.pre_requisitos);
    setStatus(especialidade.status);
    setDescricao(especialidade.descricao);
  }, [especialidade]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(ESPECIALIDADES_STORAGE_KEY);
      const current: Especialidade[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === especialidade.id
          ? {
              id: especialidade.id,
              tipo,
              pre_requisitos: preRequisitos,
              status,
              descricao,
            }
          : item
      );
      await AsyncStorage.setItem(ESPECIALIDADES_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('Especialidades');
    } catch (error) {
      console.log('Erro ao atualizar especialidade:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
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
  label: { fontWeight: 'bold', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  actions: { marginTop: 16, gap: 8 },
});

export default EditEspecialidadeScreen;