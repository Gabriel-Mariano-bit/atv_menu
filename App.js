import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import BemVindo from './src/Tela_Inicial';
import Escola from './src/Cursos/Escola';
import Calc from './src/Calc';
import Lista from './src/Lista/Lista';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Tela Inicial">
        <Drawer.Screen name="Tela Inicial" component={BemVindo} />
        <Drawer.Screen name="Escola" component={Escola} />
        <Drawer.Screen name="Calculadora" component={Calc} />
        <Drawer.Screen name="Galeria de Imagens" component={Lista} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
