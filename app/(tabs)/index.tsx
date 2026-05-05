import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

const profiles = [
  {
    name: "Denito",
    info: "104848",
    image: "https://i.pravatar.cc/200?img=12",
  },
  {
    name: "Budi Santoso",
    info: "101729",
    image: "https://i.pravatar.cc/200?img=15",
  },
  {
    name: "Sinta Aulia",
    info: "101730",
    image: "https://i.pravatar.cc/200?img=20",
  },
  {
    name: "Rizky Pratama",
    info: "101731",
    image: "https://i.pravatar.cc/200?img=25",
  },
  {
    name: "Jane Doe",
    info: "janedoe@example.com",
    image: "https://i.pravatar.cc/200?img=30",
  },
  {
    name: "John Smith",
    info: "johnsmith@example.com",
    image: "https://i.pravatar.cc/200?img=40",
  },
];

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Profile List</Text>

      {profiles.map((profile, index) => (
        <View key={index} style={styles.card}>
          <Image source={{ uri: profile.image }} style={styles.image} />
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.info}>{profile.info}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingBottom: 30,
    alignItems: "center",
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    alignItems: "center",
    marginBottom: 25,
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginBottom: 8,
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  info: {
    fontSize: 14,
    color: "gray",
    textAlign: "center",
  },
});