import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { PLANOS_SAUDE_STORAGE_KEY, Plano_saude } from './PlanosSaudeScreen';

type Props = DrawerScreenProps<DrawerParamList, 'CreatePlanoSaude'>;

const CreatePlanoSaudeScreen = ({ navigation }: Props) => {
  const [nome, setNome] = useState('');
  const [codigoAns, setCodigoAns] = useState('');
  const [cobertura, setCobertura] = useState('');
  const [telefone, setTelefone] = useState('');
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setNome('');
      setCodigoAns('');
      setCobertura('');
      setTelefone('');
      setStatus('');
    }, [])
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(PLANOS_SAUDE_STORAGE_KEY);
      const current: Plano_saude[] = raw ? JSON.parse(raw) : [];
      const novoItem: Plano_saude = {
        id: Date.now(),
        nome,
        codigo_ans: codigoAns,
        cobertura,
        telefone,
        status,
      };
      await AsyncStorage.setItem(PLANOS_SAUDE_STORAGE_KEY, JSON.stringify([...current, novoItem]));
      navigation.navigate('PlanosSaude');
    } catch (error) {
      console.log('Erro ao salvar plano de saúde:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Plano de saúde</Text>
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
      {saving
        ? <ActivityIndicator size="large" color="#4B7BE5" />
        : <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      }
      <Button title="Voltar" onPress={() => navigation.navigate('PlanosSaude')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, alignSelf: 'center' },
  label: { fontWeight: '600', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
});

export default CreatePlanoSaudeScreen;