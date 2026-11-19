import { useEffect, useState } from "react";
import { Alert, Button, FlatList, Pressable, Text, View } from "react-native";

type Produto = { id: string; nome: string; preco: number; unidade: number };
const PRODUTOS: Produto[] = Array.from({ length: 5 }, (_, indice) => ({
  id: String(indice + 1), nome: `Produto ${indice + 1}`, preco: (indice + 1) * 2.5, unidade: (indice + 1) * 2
}));

export default function tela2(){
  const [quantidade, setQuantidade] = useState(0);
  const [vazia, setVazia] = useState(false);
  const [selecionado, setSelecionado] = useState<string | null>(null);

  const produtoAtual = PRODUTOS.find((item) => item.id === selecionado);

  const total = produtoAtual ? produtoAtual.preco * quantidade : 0;

  useEffect(() => {
    setQuantidade(1);
  }, [selecionado]);

function Somar(){
  if(produtoAtual && quantidade< produtoAtual.unidade){
  setQuantidade(anterior => anterior + 1);
  }
}
    
function Diminuir(){
 setQuantidade(anterior => anterior - 1);
    
 if(quantidade==1){
    setQuantidade(1);
 }
}

function Compra(){
  if(selecionado==null){
    Alert.alert('Produto não selecionado');
  }else{
    Alert.alert(produtoAtual?.nome + ' Comprado');
  }
}

    return(
    // <View>
    //   <Text>Quantidade Atual: {quantidade}</Text>
    //   <Button onPress={Somar}
    //   title='Entrou'/>
    //   <Button onPress={Diminuir}
    //   title='Saiu'/>
    // </View>

    <View>
      <Text>Toque para selecionar o Produto:</Text>
      {/* <Button title={vazia ? 'Restaurar itens' : 'Esvaziar lista'} onPress={() => {
        setVazia(valor => !valor);
        setSelecionado(null);
      }} /> */}
      {/* data é o array; renderItem recebe { item, index, separators }.
          keyExtractor produz uma chave estável: use o ID, evitando o índice.
          extraData informa que a aparência depende também do estado selecionado.
          initialNumToRender define quantos itens renderizar inicialmente.
          contentContainerStyle aplica espaçamento no conteúdo interno. */}
      <FlatList<Produto>
        data={vazia ? [] : PRODUTOS}
        keyExtractor={item => item.id} extraData={selecionado}
        initialNumToRender={10}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => setSelecionado(item.id)}
            accessibilityRole="button" accessibilityState={{ selected: selecionado === item.id }}
          >
            <Text>{item.nome}</Text><Text>R$ {item.preco.toFixed(2).replace('.', ',')}</Text>
            <Text>Unidade: {item.unidade}</Text><Text></Text>
          </Pressable>
        )}
        // Estes componentes são renderizados antes, entre e depois dos itens.
        ListHeaderComponent={<Text></Text>}
        ItemSeparatorComponent={() => <View/>}
        ListFooterComponent={<Text>Fim do catálogo</Text>}
        // Aparece quando data não contém itens; teste pelo botão acima.
        ListEmptyComponent={<Text>Nenhum produto encontrado.</Text>}
      />
      <Text></Text>
      <Text>Produto Selecionado: {produtoAtual?.id}</Text>
      <Text>Nome: {produtoAtual?.nome}</Text>
      <Text>Preço Total: {total}</Text>
      <Text>Quantidade: {quantidade}</Text>
      <Text></Text>
      <Button onPress={Somar}
      title='Aumentar quantidade'/>
      <Button onPress={Diminuir}
      title='Diminuir quantidade'/>
      <Text></Text>
      <Button onPress={Compra}
      title="Comprar"/>
      <Text></Text>
    </View>
    );
}