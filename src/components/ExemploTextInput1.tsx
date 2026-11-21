import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function ExemploTextInput1(){
    const [textoCampo, setTextoCampo] = useState<string>('');
    const [numeroCampo, setNumeroCampo] = useState<number>(0);

    function armazenarNumero(texto: string){
        if(Number.isNaN(texto)){
            setNumeroCampo(0);
        }else{
            setNumeroCampo(Number.parseFloat(texto));
        }
    }

    const [digitos, setDigitos] = useState('');

    const preenchido = digitos.padStart(3, '0');
    const texto = `${preenchido.slice(0, -2)},${preenchido.slice(-2)}`;

    function alterarPreco(valorDigitado: string){
        const somenteDigitos = valorDigitado.replace(/\D/g, '');
        setDigitos(somenteDigitos.replace(/^0+/, ''));
    }

    const numeroOpcao1 = Number.parseFloat(texto.replace(',', '.'));

    const numeroOpcao2 = Number.parseFloat(digitos) / 100;

    return(
        <View>
            <Text>Campo com múltiplas linhas</Text>
            <TextInput onChangeText={(texto)=>{setTextoCampo(texto)}} value={textoCampo}
            style={style.campo_texto} multiline/>
            <Text>Campo para senha</Text>
            <TextInput style={style.campo_texto} secureTextEntry={true}/>
            <Text>Campo para placeholder</Text>
            <TextInput style={style.campo_texto} placeholder="Digite o seu nome" 
            placeholderTextColor={'Blue'}/>
            <Text>Campo para teclado numérico</Text>
            <TextInput style={style.campo_texto} keyboardType="twitter" 
            onChangeText={(texto) => alterarPreco(texto)} value={texto}/>
        </View>
    );
}

const style = StyleSheet.create({
    campo_texto:{ borderWidth: 2, borderColor: '#02af11', borderRadius: 5 }
})