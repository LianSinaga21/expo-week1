import React from "react";
import { View, Text, Button } from "react-native";

export default function Counter(props) {
  return (
    <View style={{ marginTop: 20, alignItems: "center" }}>
      
      <Text style={{ fontSize: 20 }}>
        Umur: {props.value}
      </Text>

      <Button title="Tambah Umur" onPress={props.handleIncrement} />
      <Button title="Kurangi Umur" onPress={props.handleDecrement} />
      <Button title="Pass Value" onPress={props.handlePassValue} />

    </View>
  );
}