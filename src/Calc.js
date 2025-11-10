import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Calc() {
  const navigation = useNavigation();

  const [n1, setN1] = useState('');
  const [n2, setN2] = useState('');
  const [res, setRes] = useState('');

  function calc(op) {
    const a = parseFloat(n1),
      b = parseFloat(n2);
    if (isNaN(a) || isNaN(b)) return setRes('Número inválido');

    let resultado;
    if (op === '+') resultado = `${a} + ${b} = ${a + b}`;
    if (op === '-') resultado = `${a} - ${b} = ${a - b}`;
    if (op === '*') resultado = `${a} × ${b} = ${a * b}`;
    if (op === '/')
      resultado =
        b === 0 ? 'Erro: divisão por 0' : `${a} ÷ ${b} = ${(a / b).toFixed(2)}`;

    setRes(resultado);
  }

  function voltar() {
    setN1('');
    setN2('');
    setRes('');
    navigation.goBack();
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#222' }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 40 }}>
        Calculadora
      </Text>

      <TextInput
        style={{ width: '70%', backgroundColor: '#fff', padding: 10, margin: 8, fontSize: 18, textAlign: 'center', borderRadius: 8 }}
        keyboardType="numeric"
        value={n1}
        onChangeText={setN1}
        placeholder="Digite o 1º número"
      />
      <TextInput
        style={{ width: '70%', backgroundColor: '#fff', padding: 10, margin: 8, fontSize: 18, textAlign: 'center', borderRadius: 8 }}
        keyboardType="numeric"
        value={n2}
        onChangeText={setN2}
        placeholder="Digite o 2º número"
      />

      <View style={{ flexDirection: 'row' }}>
        <Pressable
          onPress={() => calc('+')}
          style={{ backgroundColor: '#4CAF50', padding: 20, margin: 10, borderRadius: 50 }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>+</Text>
        </Pressable>
        <Pressable
          onPress={() => calc('-')}
          style={{ backgroundColor: '#F44336', padding: 20, margin: 10, borderRadius: 50 }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>-</Text>
        </Pressable>
      </View>

      <View style={{ flexDirection: 'row' }}>
        <Pressable
          onPress={() => calc('*')}
          style={{ backgroundColor: '#2196F3', padding: 20, margin: 10, borderRadius: 50 }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>×</Text>
        </Pressable>
        <Pressable
          onPress={() => calc('/')}
          style={{ backgroundColor: '#FF9800', padding: 20, margin: 10, borderRadius: 50 }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>÷</Text>
        </Pressable>
      </View>

      <View style={{ marginTop: 30, backgroundColor: '#444', padding: 15, borderRadius: 10, minWidth: '70%', alignItems: 'center' }}>
        <Text style={{ fontSize: 22, color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>
          {res}
        </Text>
      </View>

      <View
        style={{
          position: 'absolute',
          bottom: 20,
          left: 0,
          right: 0,
          alignItems: 'center',
        }}
      >
        <TouchableOpacity
          onPress={voltar}
          style={{
            backgroundColor: '#4CAF50',
            paddingVertical: 12,
            paddingHorizontal: 30,
            borderRadius: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 3,
            elevation: 5,
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
            Voltar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
