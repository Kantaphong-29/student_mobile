import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Order() {
  const [priceText, setPriceText] = useState("");
  const [qty, setQty] = useState(1);

  const parsedPrice = Number(priceText);
  const isValidPrice =
    priceText.trim() !== "" && !Number.isNaN(parsedPrice) && parsedPrice > 0;

  const subtotal = isValidPrice ? parsedPrice * qty : 0;
  const discount = isValidPrice && subtotal >= 200 ? subtotal * 0.1 : 0;
  const netTotal = isValidPrice ? subtotal - discount : 0;

  const handleDecrease = () => {
    setQty((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQty((prev) => prev + 1);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>คิดเงิน</Text>

        <Text style={styles.label}>ราคาต่อชิ้น (บาท)</Text>
        <TextInput
          style={styles.input}
          value={priceText}
          onChangeText={setPriceText}
          placeholder="เช่น 120"
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>จำนวน</Text>
        <View style={styles.qtyRow}>
          <Pressable
            style={[styles.qtyButton, qty <= 1 && styles.qtyButtonDisabled]}
            onPress={handleDecrease}
            disabled={qty <= 1}
          >
            <Text style={styles.qtyButtonText}>-</Text>
          </Pressable>

          <Text style={styles.qtyValue}>{qty}</Text>

          <Pressable style={styles.qtyButton} onPress={handleIncrease}>
            <Text style={styles.qtyButtonText}>+</Text>
          </Pressable>
        </View>

        <View style={styles.divider} />

        {!isValidPrice ? (
          <Text style={styles.warning}>กรุณากรอกราคาสินค้า</Text>
        ) : (
          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>ยอดรวม</Text>
              <Text style={styles.summaryValue}>{subtotal.toFixed(2)} บาท</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>ส่วนลด (10% เมื่อ 200+)</Text>
              <Text style={styles.discountValue}>-{discount.toFixed(2)} บาท</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.netLabel}>ยอดสุทธิ</Text>
              <Text style={styles.netValue}>{netTotal.toFixed(2)} บาท</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 22,
    gap: 12,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0f172a",
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: "#0f172a",
    backgroundColor: "#f8fafc",
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  qtyButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyButtonDisabled: {
    backgroundColor: "#94a3b8",
  },
  qtyButtonText: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "bold",
  },
  qtyValue: {
    fontSize: 20,
    fontWeight: "bold",
    minWidth: 32,
    textAlign: "center",
    color: "#0f172a",
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 4,
  },
  warning: {
    color: "#dc2626",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    paddingVertical: 8,
  },
  summaryBox: {
    gap: 8,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 15,
    color: "#475569",
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
  },
  discountValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#16a34a",
  },
  netLabel: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0f172a",
  },
  netValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1d4ed8",
  },
});     