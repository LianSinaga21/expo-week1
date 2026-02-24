import React from "react";
import { View, Text } from "react-native";

export default function Profile(props) {
  return (
    <View style={{ marginTop: 30 }}>
      <Text style={{ fontSize: 18 }}>
        Halo nama saya {props.name} dan umur saya {props.age} tahun
      </Text>
    </View>
  );
}