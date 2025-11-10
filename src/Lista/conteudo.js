import React from "react";
import { View, Text, Image } from "react-native";
import styles from "./style";

const Linha = ({ conteudo, index }) => {
  return (
    <View style={styles.itemContainer}>
      {/* Título com número */}
      <Text style={styles.tituloItem}>
        {index + 1}. {conteudo.titulo}
      </Text>

      {/* Imagem */}
      <Image source={conteudo.imagem} style={styles.imagem} />

      {/* Legenda abaixo da imagem */}
      <Text style={styles.legenda}>{conteudo.legenda}</Text>
    </View>
  );
};

export default Linha;
