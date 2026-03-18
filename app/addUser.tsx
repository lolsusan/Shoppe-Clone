import { useState } from "react";
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native";
import { addUser } from "@/service/user";
import { router } from "expo-router";

export default function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "admin">("customer");

  const handleAdd = async () => {
    const data = await addUser({
      name,
      email,
      password,
      avatar: "https://api.lorem.space/image/face?w=640&h=480",
      role: role,
    });

    if (data) {
      router.back();
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <Text style={styles.label}>Role</Text>

      <View style={styles.roleBox}>
        <Pressable
          style={[styles.roleBtn, role === "customer" && styles.roleActive]}
          onPress={() => setRole("customer")}
        >
          <Text>Customer</Text>
        </Pressable>

        <Pressable
          style={[styles.roleBtn, role === "admin" && styles.roleActive]}
          onPress={() => setRole("admin")}
        >
          <Text>Admin</Text>
        </Pressable>
      </View>

      <Pressable style={styles.addBtn} onPress={handleAdd}>
        <Text style={styles.addText}>Add User</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 8,
  },

  label: {
    fontWeight: "bold",
    marginTop: 10,
  },

  roleBox: {
    flexDirection: "row",
    gap: 10,
  },

  roleBtn: {
    backgroundColor: "#eee",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },

  roleActive: {
    backgroundColor: "#cce5ff",
  },

  addBtn: {
    marginTop: 15,
    backgroundColor: "green",
    padding: 12,
    borderRadius: 8,
  },

  addText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});
