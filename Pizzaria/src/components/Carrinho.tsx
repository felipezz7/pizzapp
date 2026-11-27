import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export type ItemCarrinho = {
  id: number | string;
  name: string;
  price: number;
  emoji: string;
};

type Props = {
  itens: ItemCarrinho[];
  mensagem: string;
  onRemove: (posicao: number) => void;
  onFinalizar: () => void;
};

const real = (valor: number) => "R$ " + valor.toFixed(2).replace(".", ",");

export default function Carrinho({ itens, mensagem, onRemove, onFinalizar }: Props) {
  const total = itens.reduce((soma, item) => soma + item.price, 0);

  return (
    <View>
      <Text style={styles.title}>Carrinho</Text>

      {itens.length === 0 && mensagem === "" && (
        <Text style={styles.empty}>Seu carrinho está vazio.</Text>
      )}

      {itens.map((item, i) => (
        <View key={`${item.id}-${i}`} style={styles.item}>
          <Text style={styles.itemName}>
            {item.emoji} {item.name}
          </Text>
          <Text style={styles.itemPrice}>{real(item.price)}</Text>
          <TouchableOpacity style={styles.removeButton} onPress={() => onRemove(i)}>
            <Text style={styles.removeText}>Remover</Text>
          </TouchableOpacity>
        </View>
      ))}

      {itens.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.count}>Itens no carrinho: {itens.length}</Text>
          <Text style={styles.total}>Total: {real(total)}</Text>

          <TouchableOpacity style={styles.finishButton} onPress={onFinalizar}>
            <Text style={styles.finishText}>Finalizar compra</Text>
          </TouchableOpacity>
        </View>
      )}

      {mensagem !== "" && <Text style={styles.message}>{mensagem}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 30,
    marginBottom: 15,
    fontSize: 22,
    fontWeight: "bold",
    color: "#2A1D17",
  },

  empty: {
    fontSize: 15,
    color: "#7A6A5F",
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EBDCC4",
    paddingLeft: 16,
    marginBottom: 8,
  },

  itemName: {
    flex: 1,
    fontSize: 15,
    color: "#2A1D17",
  },

  itemPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#2A1D17",
  },

  removeButton: {
    height: 44,
    paddingHorizontal: 14,
    justifyContent: "center",
  },

  removeText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#C62F1B",
  },

  footer: {
    marginTop: 8,
  },

  count: {
    fontSize: 15,
    color: "#7A6A5F",
  },

  total: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: "bold",
    color: "#2A1D17",
  },

  finishButton: {
    height: 44,
    marginTop: 16,
    backgroundColor: "#C62F1B",
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },

  finishText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ffffff",
  },

  message: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    color: "#2E7D32",
  },
});