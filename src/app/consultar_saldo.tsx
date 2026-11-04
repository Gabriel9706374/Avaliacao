import { useFocusEffect, useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { auth, db } from '../../firebaseConfig';
import type { Movimentacao } from '../types/Movimentacao';

function moeda(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function ConsultarSaldo() {
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const router = useRouter();

  const carregar = useCallback(async () => {
    const usuario = auth.currentUser;
    if (!usuario) {
      router.replace('/');
      return;
    }
    setCarregando(true);
    try {
      const consulta = query(collection(db, 'movimentacoes'), where('uid', '==', usuario.uid));
      const resultado = await getDocs(consulta);
      const itens = resultado.docs.map((item) => ({ id: item.id, ...item.data() } as Movimentacao));
      itens.sort((a, b) => b.data.localeCompare(a.data));
      setMovimentacoes(itens);
    } catch (error) {
      Alert.alert('Erro ao consultar o extrato', String(error));
    } finally {
      setCarregando(false);
    }
  }, [router]);

  useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

  const saldo = movimentacoes.reduce((total, item) => total + (item.tipo === 'entrada' ? item.valor : -item.valor), 0);


  return (
    <View style={styles.container}>
      <View style={styles.balanceCard}>
        <Text style={styles.title}>Minha conta</Text>
        <Text style={styles.balanceLabel}>Saldo atual</Text>
        <Text style={styles.balanceValue}>{moeda(saldo)}</Text>
      </View>

      <View style={styles.actionsContainer}>
        <Pressable style={styles.buttonPrimary} onPress={() => router.push('/lancar_valor')}>
          <Text style={styles.buttonTextPrimary}>Lançar valor</Text>
        </Pressable>
        
        <Pressable style={styles.buttonSecondary} onPress={carregar}>
          <Text style={styles.buttonTextSecondary}>Atualizar extrato</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Extrato (mais recentes primeiro)</Text>
      
      {carregando ? <ActivityIndicator style={styles.loader} size="large" color="#6200ee" /> : null}

      <FlatList
        data={movimentacoes}
        keyExtractor={(item) => item.id ?? `${item.data}-${item.observacao}`}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhuma movimentação cadastrada.</Text>}
        renderItem={({ item }) => (
          <View style={styles.historyCard}>
            <View style={styles.historyHeader}>
              <Text style={styles.historyObs}>{item.observacao}</Text>
              <Text style={styles.historyDate}>{item.data}</Text>
            </View>
            <Text style={[
              styles.historyValue, 
              item.tipo === 'entrada' ? styles.valueIncome : styles.valueExpense
            ]}>
              {item.tipo === 'entrada' ? '+ ' : '- '} {moeda(item.valor)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  balanceCard: {
    backgroundColor: '#6200ee',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 12,
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  balanceValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  buttonPrimary: {
    flex: 1,
    backgroundColor: '#6200ee',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonTextPrimary: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  buttonSecondary: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#6200ee',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonTextSecondary: {
    color: '#6200ee',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2f3640',
    marginBottom: 12,
  },
  loader: {
    marginVertical: 12,
  },
  listContainer: {
    paddingBottom: 24,
  },
  emptyText: {
    textAlign: 'center',
    color: '#7f8c8d',
    marginTop: 20,
    fontSize: 14,
  },
  historyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  historyHeader: {
    flex: 1,
    marginRight: 8,
  },
  historyObs: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2f3640',
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  historyValue: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  valueIncome: {
    color: '#2bc48a',
  },
  valueExpense: {
    color: '#e84118',
  },
});
