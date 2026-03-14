import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import mascara from '../css/estilo';

export default function CadCliente() {
  const [nome, setNome] = useState('');
  const [codigo, setCodigo] = useState('');
  const [valor, setValor] = useState('');

  function Cadastrar() {
    if (nome == '' || codigo == '' || valor == '') {
      alert('Preencha todos os campos!');
      return;
    }
    alert(`Produto ${nome} cadastrado com sucesso!`);
    setNome('');
  }

  return (
    <View style={mascara.containerproduto}>
      <Text style={mascara.titulo}>Cadastro de Produto</Text>

      <TextInput
        style={mascara.input}
        placeholder="Nome do Poduto"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={mascara.input}
        placeholder="Codigo"
        value={codigo}
        onChangeText={setCodigo}

      />
      <TextInput
        style={mascara.input}
        placeholder="Valor"
        value={valor}
        onChangeText={setValor}
      />
      

      <TouchableOpacity style={mascara.botao} onPress={Cadastrar}>
        <Text style={mascara.botaoTexto}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}