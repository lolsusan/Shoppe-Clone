import { StyleSheet } from "react-native";

const loginStylesScreen = StyleSheet.create({
  root: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    backgroundColor: "#f5f7fb",
  },

  title: {
    color: "#111",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
  },

  sub: {
    color: "#666",
    marginTop: 2,
    marginBottom: 18,
    textAlign: "center",
  },

  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#d1d5db",
    paddingHorizontal: 16,
    color: "#111",
    backgroundColor: "#fff",
    marginBottom: 12,
  },

  btn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },

  btnText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default loginStylesScreen;
