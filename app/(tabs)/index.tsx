import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInRight } from "react-native-reanimated";

// contoh data (kalau kamu punya data.json, tinggal import saja)
const users = [
  {
    name: "Parsaulian Mian Sinaga",
    email: "parsaulian@student.com",
    photo_url: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Budi Santoso",
    email: "budi@mail.com",
    photo_url: "https://i.pravatar.cc/150?img=2",
  },
  {
    name: "Sinta Aulia",
    email: "sinta@mail.com",
    photo_url: "https://i.pravatar.cc/150?img=3",
  },
  {
    name: "Rizky Pratama",
    email: "rizky@mail.com",
    photo_url: "https://i.pravatar.cc/150?img=4",
  },
];

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {users.map((user, index) => (
        <Animated.View
          key={index}
          entering={FadeInRight.delay(index * 200).duration(600)}
        >
          <View style={styles.card}>
            <Image source={{ uri: user.photo_url }} style={styles.avatar} />

            <View>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.email}>{user.email}</Text>
            </View>
          </View>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
  },

  email: {
    color: "gray",
  },
});