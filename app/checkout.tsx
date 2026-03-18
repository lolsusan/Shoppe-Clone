import { useEffect, useState } from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack } from "expo-router";

export default function CheckoutScreen() {
  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    const data = await AsyncStorage.getItem("cart");

    if (!data) {
      router.replace("/(tabs)");
      return;
    }

    const parsed = JSON.parse(data);

    if (parsed.length === 0) {
      router.replace("/(tabs)");
      return;
    }

    setCart(parsed);
    setLoading(false);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const placeOrder = async () => {
    await AsyncStorage.removeItem("cart");

    alert("Order placed successfully!");

    router.replace("/(tabs)");
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: "Checkout" }} />

      <View style={styles.container}>
        <Text style={styles.title}>Order Summary</Text>

        <FlatList
          data={cart}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text>{item.title}</Text>
              <Text>
                {item.quantity} × ${item.price}
              </Text>
            </View>
          )}
        />

        <Text style={styles.total}>Total: ${totalPrice.toFixed(2)}</Text>

        <Pressable style={styles.button} onPress={placeOrder}>
          <Text style={styles.buttonText}>Place Order</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  item: {
    backgroundColor: "white",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },

  total: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
  },

  button: {
    marginTop: 20,
    backgroundColor: "#e63946",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
