import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import userData from "./data.json";

export default function UserList({ navigation }) {
  return (
    <View>
      {userData.map((user, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => navigation.navigate("Profile", { user })}
        >
          <View style={{ flexDirection: "row", margin: 10 }}>
            <Image
              source={{ uri: user.photo_url }}
              style={{ width: 50, height: 50, borderRadius: 25 }}
            />

            <View style={{ marginLeft: 10 }}>
              <Text>{user.name}</Text>
              <Text>{user.email}</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}