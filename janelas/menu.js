import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import CadCliente from './CadCliente';
import CadProduto from './CadProduto';
import CadUser from './CadUser';

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
const Tab = createBottomTabNavigator();

export default function Menu() {
  return (
    <Tab.Navigator>
      
      <Tab.Screen
        name="Cadastro do Cliente"
        component={CadCliente}
        options={{
          headerShown: false,
          tabBarLabel: '',
          tabBarIcon: ({ color, size }) => (
            <Entypo
              name="add-user"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Cadastro de Produto"
        component={CadProduto}
        options={{
          headerShown: false,
          tabBarLabel: '',
          tabBarIcon: ({ color, size }) => (
            <AntDesign
              name="product"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Cadastro de Usuário"
        component={CadUser}
        options={{
          headerShown: false,
          tabBarLabel: '',
          tabBarIcon: ({ color, size }) => (
            <AntDesign
              name="user"
              color={color}
              size={size}
            />
          ),
        }}
      />

    </Tab.Navigator>
  );
}