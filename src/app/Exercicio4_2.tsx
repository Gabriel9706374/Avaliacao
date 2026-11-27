import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Exercicio4_2(){
    const [nome, setNome] = useState<string>('');

    return(
        <View>
        <TextInput style={style.campo_texto} value={nome} onChangeText={setNome}></TextInput>
        <Text>{'Bem vindo(a) ' + nome}</Text>
        </View>
    );
}

const style = StyleSheet.create({
    campo_texto:{borderWidth: 2, borderRadius: 5, margin: 5},
});