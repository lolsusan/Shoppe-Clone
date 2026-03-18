import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { router, Stack } from "expo-router";

export default function CartScreen() {
  const [cart, setCart] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);

  const loadCart = async () => {
    const data = await AsyncStorage.getItem("cart");

    if (data) {
      setCart(JSON.parse(data));
    } else {
      setCart([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadCart();
    }, []),
  );

  useFocusEffect(
    useCallback(() => {
      checkLogin();
      loadCart();
    }, []),
  );

  const updateCart = async (newCart: any[]) => {
    setCart(newCart);
    await AsyncStorage.setItem("cart", JSON.stringify(newCart));
  };

  const increaseQty = (id: number) => {
    const newCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
    );
    updateCart(newCart);
  };

  const decreaseQty = (id: number) => {
    const newCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item,
    );
    updateCart(newCart);
  };

  const removeItem = (id: number) => {
    const newCart = cart.filter((item) => item.id !== id);
    updateCart(newCart);
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const checkLogin = async () => {
    const data = await AsyncStorage.getItem("user");

    if (!data) {
      router.replace("/login");
      return;
    }

    setUser(JSON.parse(data));
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("user");
    setUser(null);

    router.replace("/login");
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: "Products",
          headerRight: () => (
            <View style={{ flexDirection: "row", gap: 15 }}>
              {user?.role === "admin" && (
                <>
                  <Pressable onPress={() => router.push("/addProduct")}>
                    <Text style={{ color: "green" }}>Add</Text>
                  </Pressable>

                  <Pressable onPress={() => router.push("/userMangement")}>
                    <Text style={{ color: "blue" }}>Users</Text>
                  </Pressable>
                </>
              )}

              <Pressable
                onPress={() => {
                  if (user) {
                    handleLogout();
                  } else {
                    router.replace("/login");
                  }
                }}
              >
                <Text style={{ color: "blue", marginRight: 10 }}>
                  {user ? "Logout" : "Login"}
                </Text>
              </Pressable>
            </View>
          ),
        }}
      />

      <View style={styles.container}>
        <FlatList
          data={cart}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.title}</Text>
                <Text style={styles.price}>${item.price}</Text>

                <View style={styles.qtyRow}>
                  <Pressable
                    style={styles.qtyButton}
                    onPress={() => decreaseQty(item.id)}
                  >
                    <Text>-</Text>
                  </Pressable>

                  <Text style={{ marginHorizontal: 10 }}>{item.quantity}</Text>

                  <Pressable
                    style={styles.qtyButton}
                    onPress={() => increaseQty(item.id)}
                  >
                    <Text>+</Text>
                  </Pressable>
                </View>
              </View>

              <Pressable onPress={() => removeItem(item.id)}>
                <Text style={{ color: "red" }}>Remove</Text>
              </Pressable>
            </View>
          )}
        />

        <View style={styles.footer}>
          <Text style={styles.total}>Total: ${totalPrice.toFixed(2)}</Text>

          <Pressable
            style={styles.checkout}
            onPress={() => router.push("/checkout")}
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>Checkout</Text>
          </Pressable>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },

  image: {
    width: 70,
    height: 70,
    marginRight: 10,
  },

  name: {
    fontWeight: "bold",
  },

  price: {
    color: "red",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  qtyButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 8,
    paddingVertical: 2,
  },

  footer: {
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },

  total: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  checkout: {
    backgroundColor: "#e63946",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
});
