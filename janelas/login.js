import { View, Text, TextInput, TouchableOpacity, ImageBackground, StyleSheet } from 'react-native';
import mascara from '../css/estilo';
import { useState } from 'react';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function Entrar() {
    if (email == "admin@admin" && senha == "123") {
      navigation.navigate('Menu');
    } else {
      alert("Acesso negado");
    }
  }

  return (
      <View style={mascara.overlay}>
        <View style={mascara.card}>
          <Text style={mascara.titulo}>Bem vindo</Text>
          <Text style={mascara.subtitulo}>Entre com sua conta</Text>

          <TextInput
            style={mascara.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}

          />
          <TextInput
            style={mascara.input}
            placeholder="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />
          <TouchableOpacity style={mascara.botao} onPress={Entrar}>
            <Text style={mascara.botaoTexto}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </View>
  );
}
