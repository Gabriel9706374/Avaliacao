import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Exercicio4_4(){
    const [email, setEmail] = useState<string>('');
    const [erroEmail, setErroEmail] = useState<boolean>(false);

    function Validar(){
        if(email.trim() === ''){
            setErroEmail(true);
            return;
        }
        if(!email.includes('@')){
            setErroEmail(true);
            return;
        }
        Alert.alert('E-mail aceito');
        setErroEmail(false);
    }

    return(
        <View>
            <Text>E-mail:</Text>
            <TextInput style={erroEmail ? styles.campo_texto_erro : styles.campo_texto} autoComplete='email' 
            keyboardType='email-address' value={email} onChangeText={setEmail}/>
            {erroEmail && <Text>Preencha um e-mail válido</Text>}
            <Button title='Validar' onPress={Validar}/>
        </View>
    );
}

const styles = StyleSheet.create({
  campo_texto:{ borderWidth: 2, borderColor: '#727272', borderRadius: 5 },
  campo_texto_erro:{ borderWidth: 2, borderColor: '#ff0000', borderRadius: 5 },
});