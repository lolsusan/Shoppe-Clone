import { Image } from "expo-image";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import styles from "@/styles/common";
import productStyle from "@/styles/common/product";
import { getProducts, deletProduct } from "@/service/product";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState, useCallback } from "react";
import { router, Stack, useFocusEffect } from "expo-router";
import { ProductItem } from "@/interface/product";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TextInput } from "react-native";

export const unstable_settings = {
  anchor: "product",
};

export default function Product() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [filteredProducts, setFilteredProducts] = useState<ProductItem[]>([]);
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  const checkLogin = async () => {
    const data = await AsyncStorage.getItem("user");
    setUser(data ? JSON.parse(data) : null);
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("user"); // xoá user khỏi storage
      setUser(null);

      router.replace("/login"); // reset màn hình -> không back lại được
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      checkLogin();
    }, []),
  );

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchProducts();
      await checkLogin();
      setLoading(false);
    };

    loadData();
  }, []);

  useEffect(() => {
    let filtered = products;

    if (category !== "all") {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (search.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    setFilteredProducts(filtered);
    setPage(1);
  }, [search, category, products]);

  const pagedProducts = filteredProducts.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage,
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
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

      <SafeAreaView style={styles.container}>
        {loading ? (
          <View style={localStyles.center}>
            <Text>Loading...</Text>
          </View>
        ) : (
          <>
            {/* Search */}
            <View style={localStyles.searchContainer}>
              <TextInput
                placeholder="Search product..."
                value={search}
                onChangeText={setSearch}
                style={localStyles.searchInput}
              />
            </View>

            {/* Category Filter */}
            <View style={localStyles.categoryContainer}>
              {[
                "all",
                "electronics",
                "jewelery",
                "men's clothing",
                "women's clothing",
              ].map((c) => (
                <Pressable
                  key={c}
                  style={[
                    localStyles.categoryBtn,
                    category === c && localStyles.categoryActive,
                  ]}
                  onPress={() => setCategory(c)}
                >
                  <Text style={{ color: category === c ? "white" : "black" }}>
                    {c}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Product List */}
            <FlatList
              data={pagedProducts}
              keyExtractor={(item) => String(item.id)}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={productStyle.listContent}
              refreshing={refreshing}
              onRefresh={onRefresh}
              renderItem={({ item }) => (
                <View style={productStyle.cardRow}>
                  {/* Image */}
                  <Image
                    source={{ uri: item.image }}
                    style={productStyle.image}
                  />

                  {/* Product Info */}
                  <Pressable
                    style={{ flex: 1 }}
                    onPress={() =>
                      router.push({
                        pathname: "/product/[id]",
                        params: { id: String(item.id) },
                      })
                    }
                  >
                    <Text>{item.title}</Text>

                    <Text>{item.price}$</Text>

                    <Text
                      numberOfLines={2}
                      style={{ fontSize: 12, color: "gray" }}
                    >
                      {item.description}
                    </Text>
                  </Pressable>

                  {/* Admin Actions */}
                  {user?.role === "admin" && (
                    <View style={localStyles.actions}>
                      <Pressable
                        onPress={() =>
                          router.push({
                            pathname: "/editProduct",
                            params: { id: String(item.id) },
                          })
                        }
                      >
                        <Text style={localStyles.edit}>Edit</Text>
                      </Pressable>

                      <Pressable
                        onPress={async () => {
                          await deletProduct(String(item.id));
                          fetchProducts();
                        }}
                      >
                        <Text style={localStyles.delete}>Delete</Text>
                      </Pressable>
                    </View>
                  )}
                </View>
              )}
            />
            <View style={localStyles.pagination}>
              <Pressable
                disabled={page === 1}
                onPress={() => setPage(page - 1)}
                style={localStyles.pageBtn}
              >
                <Text>Prev</Text>
              </Pressable>

              <Text>
                Page {page} / {totalPages || 1}
              </Text>

              <Pressable
                disabled={page === totalPages}
                onPress={() => setPage(page + 1)}
                style={localStyles.pageBtn}
              >
                <Text>Next</Text>
              </Pressable>
            </View>
          </>
        )}
      </SafeAreaView>
    </>
  );
}

const localStyles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    paddingHorizontal: 10,
    marginBottom: 10,
  },

  searchInput: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
  },

  categoryBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#eee",
    borderRadius: 20,
  },

  categoryActive: {
    backgroundColor: "#457b9d",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginVertical: 10,
  },

  pageBtn: {
    backgroundColor: "#eee",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  actions: {
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 8,
  },

  edit: {
    color: "blue",
    fontWeight: "500",
  },

  delete: {
    color: "red",
    fontWeight: "500",
  },
});
