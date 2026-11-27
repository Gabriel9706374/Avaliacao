import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Exercicio3(){
    const [nome, setNome] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [senha, setSenha] = useState<string>('');
    const [confirmaSenha, setConfirmaSenha] = useState<string>('');

    const [senhaVisivel, setSenhaVisivel] = useState<boolean>(false);
    const [confirmaSenhaVisivel, setConfirmaSenhaVisivel] = useState<boolean>(false);

    const [erroVisivel, setErroVisivel] = useState<boolean>(false);

    const [erroNome, setErroNome] = useState<boolean>(false);
    const [erroEmail, setErroEmail] = useState<boolean>(false);
    const [erroSenha, setErroSenha] = useState<boolean>(false);
    const [erroConfirmaSenha, setErroConfirmaSenha] = useState<boolean>(false);

    function validarCampos(){
        setErroVisivel(true);

        setErroNome(false);
        setErroEmail(false);
        setErroSenha(false);
        setErroConfirmaSenha(false);

        if(nome.trim() === ''){
            //Erro
            setErroNome(true);
            return false;
        }
        if(email.trim() === ''){
            //Erro
            setErroEmail(true);
            return false;
        }
        if((senha.trim().length < 6)){
            //Erro
            setErroSenha(true);
            return false;
        }
        if((confirmaSenha.trim().length < 6)){
            //Erro
            setErroConfirmaSenha(true);
            return false;
        }
        if(senha != confirmaSenha){
            //Erro
            setErroConfirmaSenha(true);
            return false;
        }

        return true;
    }

    function cadastrar(){
        if(!validarCampos()){
            return;
        }

        Alert.alert('Campos válidos, irá cadastrar...')
    }

    return (
        <View style={style.container}>
            <Text style={style.titulo_campo}>Nome</Text>
            <TextInput value={nome} onChangeText={(text)=>{setNome(text); setErroVisivel(false)}}
            style={[style.campo_texto, (erroVisivel && erroNome) && style.campo_erro]}/>
            {((erroVisivel === true) && (erroNome === true)) && <Text style={style.erro_no_preenchimento}>Preencha o nome</Text>}
            <Text style={style.titulo_campo}>Email</Text>
            <TextInput value={email} onChangeText={(text)=>{setEmail(text); setErroVisivel(false)}}
            keyboardType="email-address" autoCapitalize="none" 
            style={[style.campo_texto, (erroVisivel && erroEmail) && style.campo_erro]}/>
            {((erroVisivel === true) && (erroEmail === true)) && <Text style={style.erro_no_preenchimento}>Preencha o E-mail</Text>}
            <Text style={style.titulo_campo}>Senha</Text>
            <View style={style.painel_senha}>
            <TextInput value={senha} onChangeText={(text)=>{setSenha(text); setErroVisivel(false)}} 
            secureTextEntry={!senhaVisivel} style={[style.campo_texto, style.campo_senha, (erroVisivel && erroSenha) && style.campo_erro]}/>
            {((erroVisivel === true) && (erroSenha === true)) && <Text style={style.erro_no_preenchimento}>Preencha a senha</Text>}
            </View>
            <Text style={style.titulo_campo}>Confirmar senha</Text>
            <View style={style.painel_senha}>
            <TextInput value={confirmaSenha} onChangeText={setConfirmaSenha} secureTextEntry={!confirmaSenhaVisivel}
            style={[style.campo_texto, style.campo_senha, (erroVisivel && erroConfirmaSenha) && style.campo_erro]}/>
            {((erroVisivel === true) && (erroConfirmaSenha === true)) && <Text style={style.erro_no_preenchimento}>Preencha a senha</Text>}
            </View>
            {
                erroVisivel && <Text> Erro Visivel</Text>
            }
            <Button title="Cadastrar" onPress={cadastrar}/>
        </View>
    );
}

const style = StyleSheet.create({
    container:{flex: 1},
    titulo_campo:{fontSize: 15},
    campo_texto:{borderWidth: 2, borderRadius: 5, margin: 5},
    cinza:{borderColor: '#444444'},
    campo_erro:{borderColor: 'red', backgroundColor: '#ffebeb'},
    erro_no_preenchimento:{color: 'red'},
    painel_senha:{flexDirection:"row"},
    campo_senha:{flex: 1},
    botao_visualizar_senha:{justifyContent: 'center'},
});