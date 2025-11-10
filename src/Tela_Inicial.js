import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BemVindo = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎉 Bem-vindo ao App!</Text>
      <Text style={styles.texto}>
        Use o menu lateral para navegar entre as atividades.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  texto: {
    fontSize: 18,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});

export default BemVindo;
