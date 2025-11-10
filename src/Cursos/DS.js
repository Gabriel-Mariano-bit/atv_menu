import React from 'react';
import { View, Text } from 'react-native';

export default function DS() {
  const alunos = [
    { nome: 'Felipe Rocha', ra: '101' },
    { nome: 'Gabriel Souza', ra: '102' },
    { nome: 'Helena Lima', ra: '103' },
    { nome: 'Igor Carvalho', ra: '104' },
    { nome: 'Juliana Dias', ra: '105' },
  ];

  const disciplinas = [
    { nome: 'Programação Web', dia: 'Terça', horario: 'Manhã' },
    { nome: 'Banco de Dados', dia: 'Quinta', horario: 'Tarde' },
    { nome: 'Algoritmos', dia: 'Sexta', horario: 'Período Inteiro' },
  ];

  return (
    <View style={{ marginBottom: 30, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Curso: Desenvolvimento de Sistemas</Text>
      <Text>Período: Tarde</Text>

      <Text style={{ marginTop: 10, fontWeight: 'bold' }}>Alunos:</Text>
      {alunos.map((aluno, index) => (
        <Text key={index}>{aluno.nome} - RA: {aluno.ra}</Text>
      ))}

      <Text style={{ marginTop: 10, fontWeight: 'bold' }}>Disciplinas:</Text>
      {disciplinas.map((disciplina, index) => (
        <Text key={index}>
          {disciplina.nome} - {disciplina.dia} ({disciplina.horario})
        </Text>
      ))}
    </View>
  );
}
