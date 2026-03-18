import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { getUsers, addUser } from "../service/user";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Register() {
  const [email, setEmail] = useState("");
  const [name, setname] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const users = await getUsers();

    console.log("Input name:", name);
    console.log("Input email:", email);
    console.log("Input password:", password);

    const user = users.find((u) => u.email === email);

    console.log("Found user:", user);

    if (user) {
      alert("Email alredy exist");
      return;
    } else {
      const data = await addUser({
        name,
        email,
        password,
        avatar: "https://api.lorem.space/image/face?w=640&h=480",
        role: "customer",
      });

      if (data) {
        alert("Create account success");
        router.replace("/login");
      }
    }
  };

  return (
    <>
      <View style={{ padding: 20 }}>
        <Text>User Name</Text>
        <TextInput
          placeholder="Enter user name"
          value={name}
          onChangeText={setname}
          style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
        />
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
          onPress={handleRegister}
          style={{ backgroundColor: "blue", padding: 12, borderRadius: 5 }}
        >
          <Text
            style={{ color: "white", textAlign: "center", fontWeight: "600" }}
          >
            Register
          </Text>
        </Pressable>
      </View>
    </>
  );
}
