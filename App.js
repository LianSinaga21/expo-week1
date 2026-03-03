import React from "react";
import { ScrollView, View } from "react-native";
import { Provider as PaperProvider, Card, Title, Paragraph, Avatar } from "react-native-paper";
import userData from "./data.json";
import styles from "./AppStyle";

export default function App() {
  return (
    <PaperProvider>
      <ScrollView style={styles.screen}>

        <Title style={styles.title}>User List</Title>

        {userData.map((users, index) => (
          <Card style={styles.card} key={index}>
            <Card.Content style={{ flexDirection: "row", alignItems: "center" }}>
              
              <Avatar.Image 
                size={60} 
                source={{ uri: users.photo_url }} 
                style={{ marginRight: 15 }}
              />

              <View>
                <Title style={styles.boldText}>{users.name}</Title>
                <Paragraph>{users.email}</Paragraph>
              </View>

            </Card.Content>
          </Card>
        ))}

      </ScrollView>
    </PaperProvider>
  );
}