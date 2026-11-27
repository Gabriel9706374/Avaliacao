import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";

export default function Avaliacao1(){
    const router = useRouter();

    const [vaga, setVaga] = useState<number>(5);
    const [semVaga, setSemVaga] = useState<boolean>(false);
    const [senha, setSenha] = useState<string>('');
    const [confirmaSenha, setConfirmaSenha] = useState<string>('');

    const [senhaVisivel, setSenhaVisivel] = useState<boolean>(false);
    const [confirmaSenhaVisivel, setConfirmaSenhaVisivel] = useState<boolean>(false);

    const [erroVisivel, setErroVisivel] = useState<boolean>(false);

    const [erroSenha, setErroSenha] = useState<boolean>(false);
    const [erroConfirmaSenha, setErroConfirmaSenha] = useState<boolean>(false);
    const [senhaDiferente, setSenhaDiferente] = useState<boolean>(false);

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

    function validarCampos(){
        setErroVisivel(true);

        setErroSenha(false);
        setErroConfirmaSenha(false);
        setSenhaDiferente(false);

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
            setSenhaDiferente(true);
            return false;
        }

        return true;
    }

    function Cadastrar(){
        if(!validarCampos()){
            return;
        }

        Alert.alert('Campos válidos, irá cadastrar...')
    }

    return(
        // <View>
        //     <Text>{vaga} vagas disponíveis</Text>
        //     <Pressable onPress={ReservarVaga} disabled={semVaga==true}>
        //         <View style={semVaga ? style.desativado : style.botao}>
        //             {semVaga ? <Text style={style.texto_botao}>Turma lotada</Text> : <Text style={style.texto_botao}>Reservar vaga</Text>}
        //         </View>
        //     </Pressable>
        //     <Text style={style.titulo_campo}>Senha</Text>
        //     <View style={style.painel_senha}>
        //     <TextInput value={senha} onChangeText={(text)=>{setSenha(text); setErroVisivel(false)}} 
        //     secureTextEntry={!senhaVisivel} style={[style.campo_texto, style.campo_senha, (erroVisivel && erroSenha) && style.campo_erro]}/>
        //     </View>
        //     {((erroVisivel === true) && (erroSenha === true)) && <Text style={style.erro_no_preenchimento}>Preencha a senha</Text>}
        //     <Text style={style.titulo_campo}>Confirmar senha</Text>
        //     <View style={style.painel_senha}>
        //     <TextInput value={confirmaSenha} onChangeText={(text)=>{setConfirmaSenha(text); setErroVisivel(false)}} secureTextEntry={!confirmaSenhaVisivel}
        //     style={[style.campo_texto, style.campo_senha, (erroVisivel && erroConfirmaSenha) && style.campo_erro]}/>
        //     </View>
        //     {((erroVisivel === true) && (erroConfirmaSenha === true && senhaDiferente === false)) && <Text style={style.erro_no_preenchimento}>Preencha a senha</Text>}
        //     {((erroVisivel === true) && (senhaDiferente === true)) && <Text style={style.erro_no_preenchimento}>As senhas são diferentes</Text>}
        //     <Button title="Cadastrar" onPress={Cadastrar}/>
        // </View>

        <View>
            <Button title="A" onPress={()=> router.navigate('/Avaliacao1A')}/>
            <Text></Text>
            <Button title="B" onPress={()=> router.navigate('/Avaliacao1B')}/>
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