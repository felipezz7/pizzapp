import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  name: string;
  price: number;
  emoji: string;
  onAdd: () => void;
};

export default function FoodCard({ name, price, emoji, onAdd }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>R$ {price.toFixed(2).replace(".", ",")}</Text>

      <TouchableOpacity style={styles.button} onPress={onAdd}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    marginBottom: 16,
    padding: 14,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EBDCC4",
  },

  emoji: {
    fontSize: 40,
  },

  name: {
    minHeight: 40,
    marginTop: 8,
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
    color: "#2A1D17",
  },

  price: {
    marginVertical: 8,
    fontSize: 15,
    color: "#7A6A5F",
  },

  button: {
    width: "100%",
    height: 44,
    backgroundColor: "#2A1D17",
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#ffffff",
  },
});