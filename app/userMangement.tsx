import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  Pressable,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack } from "expo-router";
import { getUsers, deleteUser, updateUser } from "@/service/user";

import { User } from "@/interface/user";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");

  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  const checkAdmin = async () => {
    const data = await AsyncStorage.getItem("user");

    if (!data) {
      router.replace("/login");
      return;
    }

    const currentUser = JSON.parse(data);

    if (currentUser.role !== "admin") {
      router.replace("/");
      return;
    }
  };

  const handleDelete = async (id: number) => {
    console.log("delete click");

    const ok = window.confirm("Delete user?");

    if (ok) {
      const success = await deleteUser(id);

      if (success) {
        setUsers((prev) => prev.filter((u) => u.id !== id));
      }
    }
  };

  const confirmDelete = async (id: number) => {
    const ok = await deleteUser(id);

    if (ok) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } else {
      Alert.alert("Error", "Delete failed");
    }
  };

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
    setLoading(false);
  };

  const pagedUsers = filteredUsers.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage,
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  useEffect(() => {
    const init = async () => {
      await checkAdmin();
      await loadUsers();
    };

    init();
  }, []);

  useEffect(() => {
    let filtered = users;

    if (role !== "all") {
      filtered = filtered.filter((u) => u.role === role);
    }

    if (search.trim() !== "") {
      filtered = filtered.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase()),
      );
    }

    setFilteredUsers(filtered);
    setPage(1);
  }, [search, role, users]);

  useFocusEffect(
    useCallback(() => {
      loadUsers();
    }, []),
  );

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
          title: "User List",
          headerRight: () => (
            <Pressable
              onPress={() => router.push("/addUser")}
              style={{ marginRight: 10 }}
            >
              <Text style={{ color: "blue", fontWeight: "600" }}>Add</Text>
            </Pressable>
          ),
        }}
      />
      <View style={styles.filterBox}>
        <TextInput
          placeholder="Search user..."
          value={search}
          onChangeText={setSearch}
          style={styles.search}
        />

        <View style={styles.roleFilter}>
          <Pressable style={styles.roleBtn} onPress={() => setRole("all")}>
            <Text>All</Text>
          </Pressable>

          <Pressable style={styles.roleBtn} onPress={() => setRole("admin")}>
            <Text>Admin</Text>
          </Pressable>

          <Pressable style={styles.roleBtn} onPress={() => setRole("customer")}>
            <Text>Customer</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={pagedUsers}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.email}</Text>
              <Text style={styles.role}>{item.role}</Text>
            </View>

            <View style={styles.actions}>
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/edituser",
                    params: { id: String(item.id) },
                  })
                }
              >
                <Text style={styles.edit}>Edit</Text>
              </Pressable>

              <View style={styles.actions}>
                <Pressable onPress={() => handleDelete(item.id)}>
                  <Text style={styles.delete}>Delete</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.pagination}>
        <Pressable
          disabled={page === 1}
          onPress={() => setPage(page - 1)}
          style={styles.pageBtn}
        >
          <Text>Prev</Text>
        </Pressable>

        <Text>
          Page {page} / {totalPages || 1}
        </Text>

        <Pressable
          disabled={page === totalPages}
          onPress={() => setPage(page + 1)}
          style={styles.pageBtn}
        >
          <Text>Next</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 10,
    marginBottom: 10,
    borderRadius: 10,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },

  name: {
    fontWeight: "bold",
  },

  role: {
    color: "gray",
    fontSize: 12,
  },

  filterBox: {
    padding: 10,
  },

  search: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
  },

  roleFilter: {
    flexDirection: "row",
    gap: 10,
  },

  roleBtn: {
    backgroundColor: "#eee",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },

  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    alignItems: "center",
  },

  pageBtn: {
    backgroundColor: "#eee",
    padding: 8,
    borderRadius: 8,
  },
  actions: {
    gap: 8,
  },

  edit: {
    color: "blue",
  },

  delete: {
    color: "red",
  },
});
