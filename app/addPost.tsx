import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { postData } from "../services/api";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId, setUserId] = useState("1");

  const handleSubmit = async () => {
    if (!title || !body || !userId) {
      Alert.alert("Warning", "Semua field harus diisi");
      return;
    }

    try {
      const payload = {
        title,
        body,
        userId: Number(userId),
      };

      const res = await postData(payload);

      if (res.status === 201 || res.status === 200) {
        const localPostsString = await AsyncStorage.getItem("local_posts");
        const localPosts: Post[] = localPostsString
          ? JSON.parse(localPostsString)
          : [];

        const newPost: Post = {
          id: Date.now(),
          title,
          body,
          userId: Number(userId),
        };

        const updatedPosts = [newPost, ...localPosts];
        await AsyncStorage.setItem("local_posts", JSON.stringify(updatedPosts));

        Alert.alert("Success", "Post berhasil ditambahkan");
        router.back();
      }
    } catch (error) {
      console.log("POST ERROR:", error);
      Alert.alert("Error", "Gagal membuat post");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 20,
          color: "black",
        }}
      >
        Add New Post
      </Text>

      <Text style={{ color: "black", marginBottom: 5 }}>Title</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Enter title"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          marginBottom: 15,
          color: "black",
        }}
      />

      <Text style={{ color: "black", marginBottom: 5 }}>Body</Text>
      <TextInput
        value={body}
        onChangeText={setBody}
        placeholder="Enter body"
        multiline
        numberOfLines={4}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          marginBottom: 15,
          minHeight: 100,
          textAlignVertical: "top",
          color: "black",
        }}
      />

      <Text style={{ color: "black", marginBottom: 5 }}>User ID</Text>
      <TextInput
        value={userId}
        onChangeText={setUserId}
        placeholder="Enter user id"
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          padding: 10,
          marginBottom: 20,
          color: "black",
        }}
      />

      <Pressable
        onPress={handleSubmit}
        style={{
          backgroundColor: "#34C759",
          padding: 12,
          borderRadius: 8,
          marginBottom: 10,
        }}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          Submit
        </Text>
      </Pressable>

      <Pressable
        onPress={() => router.back()}
        style={{
          backgroundColor: "#FF3B30",
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          Cancel
        </Text>
      </Pressable>
    </View>
  );
}