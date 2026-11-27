import { Text, View } from "react-native";
import Produto from '../components/Exercicio4';


export default function Exercicio4_1(){
    const nome = 'Xbox 360';
    const preco = 1000.00;
    const emPromocao = true;

    return(
        <View>
            <Text>Pedido de Produto</Text>

            <Produto
            nome={nome}
            preco={preco}
            emPromocao={emPromocao}/>
        </View>    
    );
}