import { useState } from "react";
import { View, TextInput, Pressable, Text } from "react-native";
import { router, useLocalSearchParams, Stack } from "expo-router";
import { updateProduct } from "@/service/product";

export default function EditProduct() {
  const { id } = useLocalSearchParams();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const handleUpdate = async () => {
    const data = await updateProduct(Number(id), {
      title,
      price: Number(price),
    });

    if (data) {
      router.back();
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: "Edit Product" }} />

      <View style={{ padding: 20, gap: 10 }}>
        <TextInput
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
          style={{ borderWidth: 1, padding: 10 }}
        />

        <TextInput
          placeholder="Price"
          value={price}
          onChangeText={setPrice}
          style={{ borderWidth: 1, padding: 10 }}
        />

        <Pressable
          onPress={handleUpdate}
          style={{ backgroundColor: "blue", padding: 12 }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>
            Update Product
          </Text>
        </Pressable>
      </View>
    </>
  );
}
