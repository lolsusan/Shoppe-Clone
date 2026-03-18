import { useState } from "react";
import { View, TextInput, Pressable, Text } from "react-native";
import { Stack, router } from "expo-router";
import { addProduct } from "@/service/product";

export default function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("electronics");
  const [image, setImage] = useState("");

  const handleAdd = async () => {
    const data = await addProduct({
      title: title,
      price: Number(price),
      description: description,
      categoryId: categoryMap[category] || 1,
      images: [image],
    });

    if (data) {
      router.back();
    }
  };

  const categoryMap: any = {
    electronics: 1,
    clothes: 2,
    furniture: 3,
    shoes: 4,
    others: 5,
  };

  return (
    <>
      <Stack.Screen options={{ title: "Add Product" }} />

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

        <TextInput
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          style={{ borderWidth: 1, padding: 10 }}
        />

        <TextInput
          placeholder="Category (electronics, jewelery...)"
          value={category}
          onChangeText={setCategory}
          style={{ borderWidth: 1, padding: 10 }}
        />

        <TextInput
          placeholder="Image URL"
          value={image}
          onChangeText={setImage}
          style={{ borderWidth: 1, padding: 10 }}
        />

        <Pressable
          onPress={handleAdd}
          style={{
            backgroundColor: "green",
            padding: 12,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>
            Add Product
          </Text>
        </Pressable>
      </View>
    </>
  );
}
