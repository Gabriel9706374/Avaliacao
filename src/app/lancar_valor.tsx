import { useRouter } from 'expo-router';
import { addDoc, collection } from 'firebase/firestore';
import { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { auth, db } from '../../firebaseConfig';

export default function LancarValor() {
  const [tipo, setTipo] = useState<'entrada' | 'saida'>('entrada');
  const [observacao, setObservacao] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState(new Date().toISOString().slice(0, 10));
  const [salvando, setSalvando] = useState(false);
  const router = useRouter();

  async function salvar() {
    const usuario = auth.currentUser;
    const valorNumerico = Number(valor.replace(',', '.'));
    if (!usuario) {
      Alert.alert('Faça login novamente.');
      router.replace('/');
      return;
    }
    if (!observacao.trim() || !valor.trim() || !data.trim()) {
      Alert.alert('Preencha a observação, o valor e a data.');
      return;
    }
    if (!Number.isFinite(valorNumerico) || valorNumerico <= 0) {
      Alert.alert('Informe um valor maior que zero.');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) {
      Alert.alert('Use a data no formato AAAA-MM-DD.');
      return;
    }

    setSalvando(true);
    try {
      await addDoc(collection(db, 'movimentacoes'), {
        uid: usuario.uid,
        tipo,
        observacao: observacao.trim(),
        valor: valorNumerico,
        data,
        criadoEm: new Date().toISOString(),
      });
      Alert.alert('Movimentação salva.');
      router.replace('/consultar_saldo');
    } catch (error) {
      Alert.alert('Erro ao salvar', String(error));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <View>
      <Text>Lançar movimentação</Text>
      <Text>Tipo</Text>
      <Pressable onPress={() => setTipo('entrada')}>
        <Text>{tipo === 'entrada' ? '✓ ' : ''}Entrada (recebi)</Text>
        </Pressable>
      <Pressable onPress={() => setTipo('saida')}>
        <Text>{tipo === 'saida' ? '✓ ' : ''}Saída (paguei)</Text>
      </Pressable>
      <Text>Observação</Text>
      <TextInput value={observacao} onChangeText={setObservacao} 
      placeholder="Ex.: salário, mercado..." />
      <Text>Valor (R$)</Text>
      <TextInput value={valor} onChangeText={setValor} keyboardType="decimal-pad" 
      placeholder="0,00" />
      <Text>Data (AAAA-MM-DD)</Text>
      <TextInput value={data} onChangeText={setData} placeholder="2026-11-03" />
      <Pressable onPress={salvar} disabled={salvando}>
        <Text>{salvando ? 'Salvando...' : 'Salvar movimentação'}</Text>
        </Pressable>
      <Pressable onPress={() => router.back()}>
        <Text>Cancelar</Text>
      </Pressable>
    </View>
  );
}
