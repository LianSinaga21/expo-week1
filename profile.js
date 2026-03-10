import React from "react";
import { View, Text, Image, Button, StyleSheet } from "react-native";

export default function Profile({ route, navigation }) {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      
      <Image
        source={{ uri: user.photo_url }}
        style={styles.avatar}
      />

      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>{user.email}</Text>

      <View style={styles.button}>
        <Button
          title="Back to Home"
          onPress={() => navigation.navigate("Home")}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
  },

  email: {
    fontSize: 16,
    marginBottom: 20,
  },

  button: {
    marginTop: 20,
  },
});