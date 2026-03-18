import { ProductItem } from "@/interface/product";
import { getProductsDetail } from "@/service/product";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  Text,
  View,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Pressable,
} from "react-native";

export default function ProductDetailScreen() {
  const [product, setProduct] = useState<ProductItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  const { id } = useLocalSearchParams<{ id: string }>();

  const fetchProductById = async (id: string) => {
    try {
      const res = await getProductsDetail(id);
      setProduct(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const checkLogin = async () => {
    try {
      const data = await AsyncStorage.getItem("user");

      if (!data) {
        // chưa login -> chuyển login
        router.replace("/login");
        return;
      }

      const currentUser = JSON.parse(data);
      setUser(currentUser);
    } catch (error) {
      console.log("Error checking login:", error);
      router.replace("/login");
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("user");
      setUser(null);
      router.replace("/login");
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  const handleAddToCart = async () => {
    try {
      const cartData = await AsyncStorage.getItem("cart");

      let cart = cartData ? JSON.parse(cartData) : [];

      const existing = cart.find((item: any) => item.id === product?.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({
          ...product,
          quantity: 1,
        });
      }

      await AsyncStorage.setItem("cart", JSON.stringify(cart));

      alert("Product added to cart");
    } catch (error) {
      console.log("Add cart error:", error);
    }
  };

  useEffect(() => {
    const init = async () => {
      await checkLogin();

      if (id) {
        await fetchProductById(id);
      }
    };

    init();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: "Product Detail",
          headerRight: () => (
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
          ),
        }}
      />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.imageWrapper}>
            <Image source={{ uri: product?.image }} style={styles.image} />
          </View>

          <Text style={styles.title}>{product?.title}</Text>

          <Text style={styles.price}>${product?.price}</Text>

          <Text style={styles.description}>{product?.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.buttonRow}>
        <Pressable style={styles.cartButton} onPress={handleAddToCart}>
          <Text style={styles.buttonText}>Add to Cart</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 6,
  },
  imageWrapper: {
    width: 220,
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#fafafa",
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: "600",
    color: "#e63946",
    marginBottom: 15,
  },
  description: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    lineHeight: 20,
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 20,
    gap: 10,
  },

  cartButton: {
    flex: 1,
    backgroundColor: "#457b9d",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buyButton: {
    flex: 1,
    backgroundColor: "#e63946",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
