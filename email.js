import React from "react";
import { View, Text } from "react-native";

export default function Email({ route }) {
  const { email } = route.params;

  return (
    <View>
      <Text>Email: {email}</Text>
    </View>
  );
}