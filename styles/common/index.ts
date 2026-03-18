import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  textPrimary: {
    backgroundColor: "red",
    color: "white",
  },

  inputPrimary: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
  },

  collumPrimary: {
    flexDirection: "column",
    gap: 10,
  },

  rowPrimary: {
    flexDirection: "row",
    gap: 10,
  },
});

export default styles;
