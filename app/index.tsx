import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, Alert } from "react-native";
import { questoes } from "../assets/mockups/questoes";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    padding: 20,
  },
  pergunta: {
    fontWeight: "bold",
    fontSize: 22,
    marginBottom: 20,
    color: "#333333",
    textAlign: "center",
  },
  botao: {
    backgroundColor: "#4A4A4A",
    padding: 15,
    borderRadius: 8,
    marginVertical: 8,
    width: "40%",
  },
  textoBotao: {
    fontSize: 18,
    color: "white",
    textAlign: "center",
  },
  fim: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4CAF50",
    textAlign: "center",
  },
  botaoFim: {
    backgroundColor: "#ff0000ff", 
  },
});

export default function Index() {
  const [indiceQuestao, setIndiceQuestao] = useState(0);
  const [finalizado, setFinalizado] = useState(false);

  const questaoAtual = questoes[indiceQuestao];

  function verificarResposta(indiceSelecionado: number) {
    if (indiceSelecionado === questaoAtual.certa) {
      if (indiceQuestao + 1 < questoes.length) {
        setIndiceQuestao(indiceQuestao + 1);
      } else {
        setFinalizado(true);
      }
    } else {
      Alert.alert("Ops!", "Resposta incorreta. Tente novamente!");
    }
  }

  function reiniciarQuiz() {
    setIndiceQuestao(0);
    setFinalizado(false);
  }

  if (finalizado) {
    return (
      <View style={styles.container}>
        <Text style={styles.fim}>Parabéns! Você completou o quiz 🎉</Text>
        <TouchableOpacity style={[styles.botao, styles.botaoFim]} onPress={reiniciarQuiz}>
          <Text style={styles.textoBotao}>Voltar ao Início</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pergunta}>{questaoAtual.pergunta}</Text>
      {questaoAtual.respostas.map((resposta, index) => (
        <TouchableOpacity
          key={index}
          style={styles.botao}
          onPress={() => verificarResposta(index)}
        >
          <Text style={styles.textoBotao}>{resposta}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
