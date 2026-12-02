import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { PLANOS_SAUDE_STORAGE_KEY, Plano_saude } from './PlanosSaudeScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditPlanoSaude'>;

const EditPlanoSaudeScreen = ({ route, navigation }: Props) => {
  const { plano_saude } = route.params;
  const [nome, setNome] = useState(plano_saude.nome);
  const [codigoAns, setCodigoAns] = useState(plano_saude.codigo_ans);
  const [cobertura, setCobertura] = useState(plano_saude.cobertura);
  const [telefone, setTelefone] = useState(plano_saude.telefone);
  const [status, setStatus] = useState(plano_saude.status);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(plano_saude.nome);
    setCodigoAns(plano_saude.codigo_ans);
    setCobertura(plano_saude.cobertura);
    setTelefone(plano_saude.telefone);
    setStatus(plano_saude.status);
  }, [plano_saude]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(PLANOS_SAUDE_STORAGE_KEY);
      const current: Plano_saude[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === plano_saude.id
          ? {
              id: plano_saude.id,
              nome,
              codigo_ans: codigoAns,
              cobertura,
              telefone,
              status,
            }
          : item
      );
      await AsyncStorage.setItem(PLANOS_SAUDE_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('PlanosSaude');
    } catch (error) {
      console.log('Erro ao atualizar plano de saúde:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome</Text>
      <TextInput value={nome} onChangeText={setNome} style={styles.input} />
      <Text style={styles.label}>Código ANS</Text>
      <TextInput value={codigoAns} onChangeText={setCodigoAns} style={styles.input} />
      <Text style={styles.label}>Cobertura</Text>
      <TextInput value={cobertura} onChangeText={setCobertura} style={styles.input} />
      <Text style={styles.label}>Telefone</Text>
      <TextInput value={telefone} onChangeText={setTelefone} style={styles.input} />
      <Text style={styles.label}>Status</Text>
      <TextInput value={status} onChangeText={setStatus} style={styles.input} />
      {saving ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('PlanosSaude')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  label: { fontWeight: 'bold', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
});

export default EditPlanoSaudeScreen;