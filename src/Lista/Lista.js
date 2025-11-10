import React from 'react';
import { ScrollView, FlatList, View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import dados from './dados.json';
import { imagens } from './imagens';
import Linha from './conteudo';
import styles from './style';

const Lista = () => {
  const navigation = useNavigation();

  const dadosComImagens = dados.imagens.map((item) => ({
    ...item,
    imagem: imagens[item.arquivo],
  }));

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, paddingBottom: 120 }}>
        <Text style={styles.titulo}>Galeria de Imagens</Text>
        <FlatList
          data={dadosComImagens}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => <Linha conteudo={item} index={index} />}
        />
      </ScrollView>

      {/* Botão fixo "Voltar" */}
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
          onPress={() => navigation.goBack()}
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
};

export default Lista;
