import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Avaliacao1(){
    const [vaga, setVaga] = useState<number>(5);
    const [semVaga, setSemVaga] = useState<boolean>(false);

    function ReservarVaga(){
        if(vaga == 1){
            setVaga((anterior) => anterior - 1);
            setSemVaga(true);
            return;
        }
        //só para garantir que não falhe
        if(vaga == 0){
            return;
        }

        setVaga((anterior) => anterior - 1);
    }

    return(
        <View>
            <Text>{vaga} vagas disponíveis</Text>
            <Pressable onPress={ReservarVaga} disabled={semVaga==true}>
                <View style={semVaga ? style.desativado : style.botao}>
                    {semVaga ? <Text style={style.texto_botao}>Turma lotada</Text> : <Text style={style.texto_botao}>Reservar vaga</Text>}
                </View>
            </Pressable>
        </View>
    );
}

const style= StyleSheet.create({
    botao: {
        backgroundColor: 'blue',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 5,
        marginVertical: 5
    },
    desativado:{
        backgroundColor: '#636363',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 5,
        marginVertical: 5
    },
    texto_botao: {
        color: 'white'
    },
    container:{
        flex: 1
    },
    titulo_campo:{
        fontSize: 15
    },
    campo_texto:{
        borderWidth: 2, borderRadius: 5, margin: 5
    },
    cinza:{
        borderColor: '#444444'
    },
    campo_erro:{
        borderColor: 'red', backgroundColor: '#ffebeb'
    },
    erro_no_preenchimento:{
        color: 'red'
    },
    painel_senha:{
        flexDirection:"row"
    },
    campo_senha:{
        flex: 1},
    botao_visualizar_senha:{
        justifyContent: 'center'
    },
});