import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import mascara from '../css/estilo';

export default function CadCliente() {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const [email, setEmail] = useState('');

  function Cadastrar() {
    if (nome == '' || senha == '' || email == '') {
      alert('Preencha todos os campos!');
      return;
    }
    alert(`Cliente ${nome} cadastrado com sucesso!`);
    setNome('');
  }

  return (
    <View style={mascara.containeruser}>
      <Text style={mascara.titulo}>Cadastro de Usuário</Text>

      <TextInput
        style={mascara.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={mascara.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}

      />
      <TextInput
        style={mascara.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={mascara.botao} onPress={Cadastrar}>
        <Text style={mascara.botaoTexto}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}