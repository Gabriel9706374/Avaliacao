import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ExemploActivityIndicator from '../exemplos/ExemploActivityIndicator';
import ExemploButton from '../exemplos/ExemploButton';
import ExemploFlatList from '../exemplos/ExemploFlatList';
import ExemploImage from '../exemplos/ExemploImage';
import ExemploKeyboardAvoidingView from '../exemplos/ExemploKeyboardAvoidingView';
import ExemploPressable from '../exemplos/ExemploPressable';
import ExemploScrollView from '../exemplos/ExemploScrollView';
import ExemploSectionList from '../exemplos/ExemploSectionList';
import ExemploStatusBar from '../exemplos/ExemploStatusBar';
import ExemploSwitch from '../exemplos/ExemploSwitch';
import ExemploText from '../exemplos/ExemploText';
import ExemploTextInput from '../exemplos/ExemploTextInput';
import ExemploView from '../exemplos/ExemploView';

// Cada exemplo tem export default e pode ser importado/instanciado isoladamente.
const EXEMPLOS = [
  { nome: 'Text', Componente: ExemploText },
  { nome: 'TextInput', Componente: ExemploTextInput },
  { nome: 'View', Componente: ExemploView },
  { nome: 'ScrollView', Componente: ExemploScrollView },
  { nome: 'Button', Componente: ExemploButton },
  { nome: 'Pressable', Componente: ExemploPressable },
  { nome: 'Switch', Componente: ExemploSwitch },
  { nome: 'Image', Componente: ExemploImage },
  { nome: 'FlatList', Componente: ExemploFlatList },
  { nome: 'SectionList', Componente: ExemploSectionList },
  { nome: 'ActivityIndicator', Componente: ExemploActivityIndicator },
  { nome: 'StatusBar', Componente: ExemploStatusBar },
  { nome: 'KeyboardAvoidingView', Componente: ExemploKeyboardAvoidingView },
];

function Galeria() {
  const [indice, setIndice] = useState(0);
  const [alturaCabecalho, setAlturaCabecalho] = useState(0);
  const insets = useSafeAreaInsets();
  const { nome, Componente } = EXEMPLOS[indice];

  // return (
  //   <SafeAreaView style={styles.tela}>
  //     <View onLayout={evento => setAlturaCabecalho(evento.nativeEvent.layout.height)}>
  //       <Text style={styles.titulo}>Laboratório de Core Components</Text>
  //       <Text style={styles.dica}>Deslize o menu e selecione um exemplo.</Text>
  //       {/* Só o menu rola na horizontal. A área do exemplo é uma View com flex: 1,
  //           evitando aninhar FlatList/SectionList em ScrollView vertical. */}
  //       <ScrollView horizontal style={styles.menu} contentContainerStyle={styles.opcoes}>
  //         {EXEMPLOS.map((exemplo, posicao) => (
  //           <Pressable
  //             key={exemplo.nome} accessibilityRole="button"
  //             accessibilityState={{ selected: posicao === indice }}
  //             style={[styles.opcao, posicao === indice && styles.ativa]}
  //             onPress={() => { Keyboard.dismiss(); setIndice(posicao); }}
  //           >
  //             <Text style={posicao === indice ? styles.textoAtivo : styles.textoOpcao}>{exemplo.nome}</Text>
  //           </Pressable>
  //         ))}
  //       </ScrollView>
  //     </View>
  //     <View style={styles.exemplo}>
  //       {/* key reinicia o estado ao trocar de exemplo. O de teclado recebe o
  //           deslocamento do cabeçalho e da área segura, medidos nesta tela.
  //           Se o navegador adicionar outro cabeçalho, considere sua altura também. */}
  //       {nome === 'KeyboardAvoidingView' ? (
  //         <ExemploKeyboardAvoidingView key={nome} keyboardVerticalOffset={alturaCabecalho + insets.top} />
  //       ) : <Componente key={nome} />}
  //     </View>
  //   </SafeAreaView>
  // ); {/*<SafeAreaProvider><Galeria /></SafeAreaProvider>;*/}
}



export default function Index() {
  const [quantidade, setQuantidade] = useState(0);
  const [titulo, setTitulo] = useState<string>('');
  const router = useRouter();

function Somar(){
  setQuantidade(anterior => anterior + 1);
}

function Diminuir(){
  setQuantidade(anterior => anterior - 1);

  if(quantidade==0){
    setQuantidade(0);
  }
}

function Confirmar(){
  if(titulo == ''){
    Alert.alert('Sem Título')
  }else{
  Alert.alert('Título: ' + titulo + ' Quantidade: ' + quantidade);
  }
}

  // Em um projeto que já tenha SafeAreaProvider no layout raiz, reutilize-o.
  return (
    <View>
      <Text>Título: </Text>
      <TextInput value={titulo} onChangeText={setTitulo}></TextInput>
      <Text>Quantidade Atual: {quantidade}</Text>
      <Button onPress={Somar}
      title='Entrou'/>
      <Button onPress={Diminuir}
      title='Saiu'/>
      <Text></Text>
      <Button onPress={Confirmar}
      title='Confirmar'/>
      <Text></Text>
      <Text></Text>
      <Button onPress={() => router.push('/tela2')}
      title='Segunda Tela'/>
    </View>
);
}