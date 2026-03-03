import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  screen: {
    padding: 15,
    marginTop: 40,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  container: {
    marginBottom: 15,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    gap: 15,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },

  boldText: {
    fontWeight: "bold",
    fontSize: 16,
  },

  email: {
    color: "gray",
  },
});

export default styles;