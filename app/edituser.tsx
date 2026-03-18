import { useEffect, useState } from "react";
import { View, TextInput, Pressable, Text } from "react-native";
import { router, useLocalSearchParams, Stack } from "expo-router";
import { updateUser } from "@/service/user";

export default function EditUser() {
  const { id } = useLocalSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleUpdate = async () => {
    const data = await updateUser(Number(id), {
      name,
      email,
    });

    if (data) {
      router.back();
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: "Edit User" }} />

      <View style={{ padding: 20, gap: 10 }}>
        <TextInput
          placeholder="Name"
          value={name}
          onChangeText={setName}
          style={{
            borderWidth: 1,
            padding: 10,
            borderRadius: 8,
          }}
        />

        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={{
            borderWidth: 1,
            padding: 10,
            borderRadius: 8,
          }}
        />

        <Pressable
          onPress={handleUpdate}
          style={{
            backgroundColor: "blue",
            padding: 12,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>Update</Text>
        </Pressable>
      </View>
    </>
  );
}
