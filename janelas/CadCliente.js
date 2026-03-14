import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import mascara from '../css/estilo';

export default function CadCliente() {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');

  function Cadastrar() {
    if (nome == '' || telefone == '' || email == '') {
      alert('Preencha todos os campos!');
      return;
    }
    alert(`Cliente ${nome} cadastrado com sucesso!`);
    setNome('');
  }

  return (
    <View style={mascara.containercliente}>
      <Text style={mascara.titulo}>Cadastro de Cliente</Text>

      <TextInput
        style={mascara.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={mascara.input}
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}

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