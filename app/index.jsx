import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";

export default function App() {
  const [carros, setCarros] = useState([]);

  useEffect(() => {
    fetch("https://fabiooliveira.cloud/api_aula/veiculos/", {
      headers: {
        Authorization: "c6a8ea3f9c1e47b2d89f0d41b7f3c2d0",
      },
    })
      .then((res) => res.json())
      .then((data) => setCarros(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <ScrollView style={styles.container}>
      {carros.map((carro) => (
        <View key={carro.codVeiculo} style={styles.card}>
          <Image source={{ uri: carro.linkFoto }} style={styles.img} />
          <Text style={styles.titulo}>
            {carro.modelo} - {carro.marca}
          </Text>
          <Text>Ano: {carro.anoFabricacao}</Text>
          <Text>Preço: R$ {carro.preco}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  card: {
    marginBottom: 20,
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 8,
  },
  img: { width: "30%", height: 250, borderRadius: 8, marginBottom: 10 },
  titulo: { fontSize: 18, fontWeight: "bold" },
});
