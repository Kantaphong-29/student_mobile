import { StyleSheet, Text, TextInput, View } from "react-native";
import { useState } from "react";

function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

export default function Calc() {
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  // TextInput ให้ค่าเป็น string เสมอ ต้องแปลงเป็นตัวเลขก่อนคำนวณ
  const priceNum = parseFloat(price);
  const quantityNum = parseFloat(quantity);
  const isValid = !isNaN(priceNum) && !isNaN(quantityNum);

  const total = isValid ? calculateTotal(priceNum, quantityNum) : 0;
  const totalWithVat = total * 1.07;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="ราคาสินค้า"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />
      <TextInput
        style={styles.input}
        placeholder="จำนวน"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      {isValid ? (
        <View style={styles.result}>
          <Text style={styles.text}>ราคารวม: {total.toFixed(2)} บาท</Text>
          <Text style={styles.text}>
            ราคารวม VAT 7%: {totalWithVat.toFixed(2)} บาท
          </Text>
        </View>
      ) : (
        <Text style={styles.warning}>กรุณากรอกราคาและจำนวน</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
  },
  result: { gap: 8 },
  text: { fontSize: 22 },
  warning: { fontSize: 18, color: "#dc2626" },
});