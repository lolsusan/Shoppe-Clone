import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  Pressable,
  TextInput,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack } from "expo-router";
import { updateUser } from "@/service/user";

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const checkLogin = async () => {
    try {
      const data = await AsyncStorage.getItem("user");

      if (!data) {
        router.replace("/login");
        return;
      }

      const currentUser = JSON.parse(data);

      setUser(currentUser);
      setName(currentUser.name);
      setAvatar(currentUser.avatar);
      setEmail(currentUser.email);
    } catch (error) {
      console.log(error);
      router.replace("/login");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("user");
    router.replace("/login");
  };

  const handleUpdate = async () => {
    if (!user) return;

    const updateData: any = {
      name: name,
      avatar: avatar,
      email: email,
    };

    if (password.trim() !== "") {
      updateData.password = password;
    }

    const updated = await updateUser(user.id, updateData);

    if (updated) {
      const newUser = {
        ...user,
        ...updated,
      };

      await AsyncStorage.setItem("user", JSON.stringify(newUser));

      setUser(newUser);
      setEditing(false);
      setPassword("");

      Alert.alert("Success", "Profile updated");
    } else {
      Alert.alert("Error", "Update failed");
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  if (loading || !user) {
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
        <Image
          source={{ uri: editing ? avatar : user.avatar }}
          style={styles.avatar}
        />

        {editing ? (
          <>
            <Text style={styles.label}>Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              style={styles.input}
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />

            <Text style={styles.label}>Avatar URL</Text>
            <TextInput
              value={avatar}
              onChangeText={setAvatar}
              style={styles.input}
            />

            <Text style={styles.label}>New Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              secureTextEntry
              placeholder="Leave empty if not changing"
            />

            <Pressable style={styles.saveBtn} onPress={handleUpdate}>
              <Text style={styles.btnText}>Save</Text>
            </Pressable>

            <Pressable
              style={styles.cancelBtn}
              onPress={() => setEditing(false)}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.name}>{user.name}</Text>

            <View style={styles.infoBox}>
              <Text style={styles.label}>Email</Text>
              <Text>{user.email}</Text>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.label}>Role</Text>
              <Text>{user.role}</Text>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.label}>User ID</Text>
              <Text>{user.id}</Text>
            </View>

            <Pressable style={styles.editBtn} onPress={() => setEditing(true)}>
              <Text style={styles.btnText}>Edit Profile</Text>
            </Pressable>
          </>
        )}

        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.btnText}>Logout</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  infoBox: {
    width: "100%",
    maxWidth: 350,
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  label: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  input: {
    width: "100%",
    maxWidth: 350,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "white",
  },

  editBtn: {
    marginTop: 15,
    backgroundColor: "#457b9d",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  saveBtn: {
    backgroundColor: "#2a9d8f",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
  },

  cancelBtn: {
    backgroundColor: "#999",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
  },

  logoutBtn: {
    marginTop: 20,
    backgroundColor: "#e63946",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  btnText: {
    color: "white",
    fontWeight: "600",
  },
});
