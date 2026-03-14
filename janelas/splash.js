import { View, Text, Image } from 'react-native';
import mascara from '../css/estilo';
export default function Splash({ navigation }) {
  async function Prepare() {
    try {
      await new Promise((tempo) => setTimeout(tempo, 3000));
    } catch (e) {
      alert(e);
    } finally {
      navigation.navigate('Login');
    }
  }
  Prepare();

  return (
    <View style={mascara.container}>
      <Image
        source={require('../img/logo.png')} // nome do arquivo que você subiu no Snack
        style={mascara.logo}
        resizeMode="contain"
      />
      <View style={mascara.logoBox}>
        <View style={mascara.logoInner} />
      </View>

      <Text style={mascara.titulo}>SportFind</Text>
      <Text style={mascara.subtitulo}>SportFind te mostra o Caminho</Text>

      <View style={mascara.barraFundo}>
        <View style={mascara.barraFill} />
      </View>
    </View>
  );
}
