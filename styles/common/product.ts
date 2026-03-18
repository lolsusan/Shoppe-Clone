import { StyleSheet } from "react-native";

const productScreen = StyleSheet.create({
  listContent: {
    paddingBottom: 100,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",

    gap: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#eee",

    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  image: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
});

export default productScreen;
