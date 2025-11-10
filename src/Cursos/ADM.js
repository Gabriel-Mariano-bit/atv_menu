import React from 'react';
import { View, Text } from 'react-native';

export default function ADM() {
  const alunos = [
    { nome: 'Ana Silva', ra: '001' },
    { nome: 'Bruno Lima', ra: '002' },
    { nome: 'Carlos Souza', ra: '003' },
    { nome: 'Daniela Santos', ra: '004' },
    { nome: 'Eduardo Pereira', ra: '005' },
  ];

  const disciplinas = [
    { nome: 'Gestão Empresarial', dia: 'Segunda', horario: 'Manhã' },
    { nome: 'Marketing', dia: 'Quarta', horario: 'Tarde' },
    { nome: 'Economia', dia: 'Sexta', horario: 'Período Inteiro' },
  ];

  return (
    <View style={{ marginBottom: 30, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Curso: Administração</Text>
      <Text>Período: Manhã</Text>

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
