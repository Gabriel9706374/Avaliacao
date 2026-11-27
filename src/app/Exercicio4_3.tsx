import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function Exercicio4_3(){
    const nome = 'Xbox 360';
    const preco = 1000.00;

    const [exibir, setExibir] = useState<boolean>(false);

    function Exibir(){
        if(exibir){
            return true
        }else{
            return false
        }
    }

    return(
        <View>
            <Text>Nome: {nome}</Text>
            <Text>Preço: {preco}</Text>
            {exibir && <Text>Versão: 2.0</Text>}
            <Pressable onPress={()=>setExibir((anterior)=> !anterior)}>
                <Text>
                    {exibir ? 'Ocultar Detalhe' : 'Mostrar Detalhe'}
                </Text>
            </Pressable>
        </View>
    );
}