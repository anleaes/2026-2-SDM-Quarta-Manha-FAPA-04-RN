import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { DrawerParamList } from '../navigation/DrawerNavigator';
import { PROFISSIONAIS_SAUDE_STORAGE_KEY, Profissional_saude } from './ProfissionaisSaudeScreen';

type Props = DrawerScreenProps<DrawerParamList, 'EditProfissionalSaude'>;

const EditProfissionalSaudeScreen = ({ route, navigation }: Props) => {
  const { profissional_saude } = route.params;
  const [nome, setNome] = useState(profissional_saude.nome);
  const [registro, setRegistro] = useState(profissional_saude.registro);
  const [especialidade, setEspecialidade] = useState(profissional_saude.especialidade);
  const [telefone, setTelefone] = useState(profissional_saude.telefone);
  const [email, setEmail] = useState(profissional_saude.email);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNome(profissional_saude.nome);
    setRegistro(profissional_saude.registro);
    setEspecialidade(profissional_saude.especialidade);
    setTelefone(profissional_saude.telefone);
    setEmail(profissional_saude.email);
  }, [profissional_saude]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const raw = await AsyncStorage.getItem(PROFISSIONAIS_SAUDE_STORAGE_KEY);
      const current: Profissional_saude[] = raw ? JSON.parse(raw) : [];
      const updated = current.map(item =>
        item.id === profissional_saude.id
          ? { id: profissional_saude.id, nome, registro, especialidade, telefone, email }
          : item
      );
      await AsyncStorage.setItem(PROFISSIONAIS_SAUDE_STORAGE_KEY, JSON.stringify(updated));
      navigation.navigate('ProfissionaisSaude');
    } catch (error) {
      console.log('Erro ao atualizar Profissional de saude:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome</Text>
      <TextInput value={nome} onChangeText={setNome} style={styles.input} />
      <Text style={styles.label}>Registro</Text>
      <TextInput value={registro} onChangeText={setRegistro} style={styles.input} />
      <Text style={styles.label}>Especialidade</Text>
      <TextInput value={especialidade} onChangeText={setEspecialidade} style={styles.input} />
      <Text style={styles.label}>Telefone</Text>
      <TextInput value={telefone} onChangeText={setTelefone} style={styles.input} />
      <Text style={styles.label}>E-mail</Text>
      <TextInput value={email} onChangeText={setEmail} style={styles.input} />
      {saving ? (
        <ActivityIndicator size="large" color="#4B7BE5" />
      ) : (
        <Button title="Salvar" onPress={handleSave} color="#4B7BE5" />
      )}
      <Button title="Voltar" onPress={() => navigation.navigate('ProfissionaisSaude')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  label: { fontWeight: 'bold', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
});

export default EditProfissionalSaudeScreen;