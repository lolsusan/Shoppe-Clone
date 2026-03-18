import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { getUsers } from "../service/user";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const users = await getUsers();

    console.log("Input email:", email);
    console.log("Input password:", password);

    const user = users.find((u) => u.email === email);

    console.log("Found user:", user);

    if (!user) {
      alert("Email does not exist");
      return;
    }

    if (user.password !== password) {
      alert("Incorrect password");
      return;
    }

    alert("Login success");
    await AsyncStorage.setItem("user", JSON.stringify(user));

    router.replace("/(tabs)");
  };

  const handleRegister = async () => {
    router.push("/register");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Email</Text>

      <TextInput
        placeholder="Enter email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <Text>Password</Text>

      <TextInput
        placeholder="Enter password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />

      <Pressable
        onPress={handleLogin}
        style={{ backgroundColor: "blue", padding: 12, borderRadius: 5 }}
      >
        <Text
          style={{ color: "white", textAlign: "center", fontWeight: "600" }}
        >
          Login
        </Text>
      </Pressable>

      <Pressable
        onPress={handleRegister}
        style={{ padding: 12, borderRadius: 5 }}
      >
        <Text>Register</Text>
      </Pressable>
    </View>
  );
}
