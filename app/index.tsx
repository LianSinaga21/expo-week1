import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Home() {

  const router = useRouter();

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Home Page</Text>

      <Button
        title="Go to Student Data"
        onPress={() => router.push("/student")}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

});