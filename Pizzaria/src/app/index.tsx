import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Carrinho, { type ItemCarrinho } from "../components/Carrinho";
import FoodCard from "../components/FoodCards";
import { foods } from "../constants/foods";

// Faixa xadrez do topo do banner (2 linhas de quadradinhos de 7px)
function Xadrez() {
  return (
    <View style={styles.checkered}>
      {[0, 1].map((row) => (
        <View key={row} style={styles.checkeredRow}>
          {Array.from({ length: 70 }).map((_, i) => (
            <View
              key={i}
              style={{
                width: 7,
                height: 7,
                backgroundColor: (i + row) % 2 === 0 ? "#ffffff" : "#C62F1B",
              }}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

export default function HomeScreen() {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);
  const [mensagem, setMensagem] = useState("");

  function adicionar(item: ItemCarrinho) {
    setItens([...itens, item]);
    setMensagem("");
  }

  function remover(posicao: number) {
    setItens(itens.filter((_, i) => i !== posicao));
  }

  function finalizar() {
    setItens([]);
    setMensagem("Compra realizada com sucesso!");
  }

  return (
    <ScrollView style={styles.page}>
      <View style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.greeting}>Olá! 👋</Text>

          <Text style={styles.title}>O que deseja comer hoje?</Text>
        </View>

        <View style={styles.banner}>
          <Xadrez />

          <Text style={styles.offer}>OFERTA ESPECIAL</Text>

          <Text style={styles.bannerTitle}>Pizza Grande + Refri</Text>

          <Text style={styles.bannerText}>
            Uma combinação perfeita para seu pedido.
          </Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Peça agora</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Categorias</Text>

        <View style={styles.categories}>

          <TouchableOpacity style={styles.category}>
            <Text style={styles.emoji}>🍕</Text>
            <Text style={styles.categoryText}>Tradicionais</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.category}>
            <Text style={styles.emoji}>🍫</Text>
            <Text style={styles.categoryText}>Doces</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.category}>
            <Text style={styles.emoji}>🥤</Text>
            <Text style={styles.categoryText}>Bebidas</Text>
          </TouchableOpacity>

        </View>

        <Text style={styles.sectionTitle}>Mais pedidos</Text>

        <View style={styles.foods}>
          {foods.map((food) => (
            <FoodCard
              key={food.id}
              name={food.name}
              price={food.price}
              emoji={food.emoji}
              onAdd={() => adicionar(food)}
            />
          ))}
        </View>

        <Carrinho
          itens={itens}
          mensagem={mensagem}
          onRemove={remover}
          onFinalizar={finalizar}
        />

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  page: {
    flex: 1,
    backgroundColor: "#FFF8EC",
  },

  container: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  header: {
    marginTop: 50,
    marginBottom: 25,
  },

  greeting: {
    fontSize: 16,
    color: "#7A6A5F",
  },

  title: {
    marginTop: 5,
    fontSize: 28,
    fontWeight: "bold",
    color: "#2A1D17",
  },

  banner: {
    overflow: "hidden",
    backgroundColor: "#C62F1B",
    borderRadius: 16,
    paddingTop: 39,
    paddingHorizontal: 25,
    paddingBottom: 25,
  },

  checkered: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 14,
    overflow: "hidden",
  },

  checkeredRow: {
    flexDirection: "row",
  },

  offer: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "bold",
  },

  bannerTitle: {
    marginTop: 8,
    color: "#ffffff",
    fontSize: 25,
    fontWeight: "bold",
  },

  bannerText: {
    marginTop: 8,
    color: "#ffffff",
    fontSize: 15,
  },

  button: {
    height: 44,
    paddingHorizontal: 24,
    backgroundColor: "#ffffff",
    borderRadius: 999,
    marginTop: 20,
    alignSelf: "flex-start",
    justifyContent: "center",
  },

  buttonText: {
    color: "#C62F1B",
    fontWeight: "bold",
    fontSize: 16,
  },

  sectionTitle: {
    marginTop: 30,
    marginBottom: 15,
    fontSize: 22,
    fontWeight: "bold",
    color: "#2A1D17",
  },

  categories: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  category: {
    width: "30%",
    backgroundColor: "#ffffff",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EBDCC4",
  },

  categoryText: {
    fontSize: 14,
    color: "#2A1D17",
  },

  emoji: {
    fontSize: 30,
    marginBottom: 5,
  },

  foods: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

});