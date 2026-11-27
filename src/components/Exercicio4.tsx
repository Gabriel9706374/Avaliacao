import { Text, View } from "react-native";

type ProdutoProps = {
    nome: string,
    preco: number,
    emPromocao: boolean
};

export default function Exercicio4(props: ProdutoProps){
    return(
        <View>
            <Text>Nome: {props.nome}</Text>
            <Text>Preço: {props.preco.toFixed(2)}</Text>
            {props.emPromocao && <Text>Promoção de Black Friday</Text>}
        </View>
    )
}